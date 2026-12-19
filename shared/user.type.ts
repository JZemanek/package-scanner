export type User = {
    uuid: string,
    fullName: string,
    role: string,
    username: string,
    password: string,
    createdAt: string,
    updatedAt: string
};

export type UserCreate = {
    uuid: string,
    role: string,
    username: string,
    password: string,
    fullName: string
};