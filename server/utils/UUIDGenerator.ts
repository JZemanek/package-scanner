export const generateUUID = () => {
    // Create random uuid
    const uuid:string = crypto.randomUUID();
    return uuid;
}