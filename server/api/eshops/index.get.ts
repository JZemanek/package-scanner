import { getAllEshopsForFilter } from "~~/server/services/eshop.service";

export default defineEventHandler(async (event) => {
  try {
    const eshops = await getAllEshopsForFilter();
    setResponseStatus(event, 200);
    return eshops;
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Internal server error.",
      message: "Server error while getting all eshops.",
      cause: error,
    });
  }
});
