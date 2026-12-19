import { createNewUser } from "~~/server/services/user.service";
import type { UserCreate } from "../../../shared/user.type";

export default defineEventHandler(async (event) => {
  const body = await readBody<UserCreate>(event);

  if (!body) {
    throw createError({
      statusCode: 400,
      statusMessage: "Chybějící data.",
    });
  }

  try {
    await createNewUser(body);

    setResponseStatus(event, 201);

    return {
      success: true,
      message: "Uživatel byl úspěšně vytvořen.",
    };
  } catch (error) {
    console.error(error);

    throw createError({
      statusCode: 500,
      statusMessage: "Failed to create user",
    });
  }
});