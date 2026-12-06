export type PriorityColor = {
    backgroundColor: string
    color: string
    id: number
    name: string
}

export type PriorityResponse = {
    alias: string
    color: PriorityColor
    id: number
    logo: {
        file: string
        mimeType: string
    }
    name: string
}
