export type ProjectStatus = "draft" | "matching" | "in_progress" | "review" | "completed" | "cancelled"
export type MessageRole = "client" | "designer" | "ai"
export type OfferStatus = "pending" | "accepted" | "declined"
export type MilestoneStatus = "pending" | "in_progress" | "delivered" | "approved"

export interface Project {
  id: string
  title: string
  client_id: string
  designer_id: string | null
  status: ProjectStatus
  budget: number
  designer_payout: number
  estimated_hours: number
  deadline: string
  brief: string
  project_type: string
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  project_id: string
  role: MessageRole
  sender_name: string
  content: string
  metadata: Record<string, unknown> | null
  created_at: string
}

export interface Designer {
  id: string
  name: string
  email: string
  avatar_url: string | null
  specialty: string
  hourly_rate: number
  rating: number
  projects_completed: number
  available: boolean
  created_at: string
}

export interface Client {
  id: string
  name: string
  email: string
  company: string | null
  avatar_url: string | null
  created_at: string
}

export interface Milestone {
  id: string
  project_id: string
  title: string
  status: MilestoneStatus
  due_date: string
  payout_amount: number
  order: number
}

export interface DesignerOffer {
  id: string
  project_id: string
  designer_id: string
  status: OfferStatus
  payout: number
  estimated_hours: number
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      projects: { Row: Project; Insert: Omit<Project, "id" | "created_at" | "updated_at">; Update: Partial<Project> }
      messages: { Row: Message; Insert: Omit<Message, "id" | "created_at">; Update: Partial<Message> }
      designers: { Row: Designer; Insert: Omit<Designer, "id" | "created_at">; Update: Partial<Designer> }
      clients: { Row: Client; Insert: Omit<Client, "id" | "created_at">; Update: Partial<Client> }
      milestones: { Row: Milestone; Insert: Omit<Milestone, "id">; Update: Partial<Milestone> }
      designer_offers: { Row: DesignerOffer; Insert: Omit<DesignerOffer, "id" | "created_at">; Update: Partial<DesignerOffer> }
    }
  }
}
