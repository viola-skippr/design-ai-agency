"use client"

import { useEffect, useState, useCallback } from "react"
import type { Message, MessageRole } from "./database.types"
import { mockMessages } from "./mock-data"
import { supabase } from "./supabase"

const USE_MOCK = !process.env.NEXT_PUBLIC_SUPABASE_URL

export function useChat(projectId: string) {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (USE_MOCK) {
      setMessages(mockMessages.filter((m) => m.project_id === projectId))
      setLoading(false)
      return
    }

    async function fetchMessages() {
      const { data } = await supabase
        .from("messages")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: true })

      if (data) setMessages(data)
      setLoading(false)
    }

    fetchMessages()

    const channel = supabase
      .channel(`messages:${projectId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `project_id=eq.${projectId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message])
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [projectId])

  const sendMessage = useCallback(
    async (content: string, role: MessageRole, senderName: string) => {
      if (USE_MOCK) {
        const newMsg: Message = {
          id: `msg-${Date.now()}`,
          project_id: projectId,
          role,
          sender_name: senderName,
          content,
          metadata: null,
          created_at: new Date().toISOString(),
        }
        setMessages((prev) => [...prev, newMsg])
        return
      }

      await supabase.from("messages").insert({
        project_id: projectId,
        role,
        sender_name: senderName,
        content,
        metadata: null,
      })
    },
    [projectId],
  )

  return { messages, loading, sendMessage }
}
