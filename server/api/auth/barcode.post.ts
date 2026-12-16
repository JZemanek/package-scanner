import { findUserByBarcodeHash } from "~~/server/repositories/user.repo";

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);
    const barcode: string = body.barcode;

    const user = await findUserByBarcodeHash(barcode);

    if (!user) {
      throw createError({
        statusCode: 401,
        statusMessage: "Unauthorized",
        message: "Neplatný přihlašovací kód.",
      });
    }

    await replaceUserSession(event, {
      user: {
        uuid: user.uuid,
        username: user.username,
        role: user.role,
      },
    });

    return {
      success: true,
      message: "Uživatel úspěšně přihlášen.",
    };
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Internal Server Error",
      cause: error,
    });
  }
});
