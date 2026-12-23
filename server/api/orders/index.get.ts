import { getOrdersForTable } from "~~/server/services/order.service";

export default defineEventHandler(async (event) => {
    await requireUserSession(event, {
        status: 401,
        message: "Přístup zamítnut.",
    });

    try {
        const orders = await getOrdersForTable();
        return orders;
    } catch (error) {
        throw createError({
            statusCode: 500,
            statusMessage: "Internal Server Error",
            message: "Nepodařilo se načíst objednávky.",
            cause: error,
        });
    }
});