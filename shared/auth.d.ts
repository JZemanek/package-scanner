declare module "#auth-utils" {
    interface User {
        uuid: string;
        username: string;
        role: string;
    }
}

export {};