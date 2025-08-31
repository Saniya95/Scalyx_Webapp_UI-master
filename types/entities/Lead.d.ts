export interface ILead {
    id: string
    name: string
    avatar: string
    category: string
    priceRange: string
    probability: number
    waiting: string
    responsible: string
    status?: "dead" | "active"
    description: string
}