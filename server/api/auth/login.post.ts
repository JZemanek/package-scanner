import { authenticateByPassword } from "~~/server/services/auth.service";

export default defineEventHandler(async (event) => {
  type LoginData = {
    username: string;
    password: string;
  };

  console.log('API')

  try {
    const body = await readBody<LoginData>(event);
    const user = await authenticateByPassword(body.username, body.password);

    if (!user) {
      throw createError({
        statusCode: 401,
        statusMessage: "Unauthorized",
        message: "Neplatné uživatelské jméno nebo heslo.",
      });
    }

    replaceUserSession(event, {
      user: {
        uuid: user.uuid,
        username: user.username,
        role: user.role,
      },
    });

    console.log('API')

    return {
      success: true,
      message: "Uživatel úspěšně přihlášen.",
    };

  } catch (error) {
    console.log(error);
    throw error;
/*     throw createError({
      statusCode: 500,
      statusMessage: "Internal server error.",
      cause: error,
    }); */
  }
});
