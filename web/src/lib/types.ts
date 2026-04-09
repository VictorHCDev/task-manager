type AuthResponse = {
    token: string,
    name: string,
    email: string
}

type Task = {
    id: string,
    title: string,
    description: string | null,
    isCompleted: boolean,
    createdAtUtc: string
}

export type { AuthResponse, Task }