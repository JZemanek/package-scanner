import type { EshopResponse } from "~~/shared/eshop.type";

export const returnAllEshopData = async () => {
    const requestFetch = useRequestFetch();

    try {
        const result = await requestFetch<EshopResponse[]>(
            "/api/eshops"
        );

        return result;
    } catch (error) {
        throw new Error("Error while getting eshops. " + error);
    }
};
