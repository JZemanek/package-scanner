import { input, password } from "@inquirer/prompts";
import { createNewUser } from "../services/user.service";
import database from "../utils/db";
import type { UserCreate } from "../../shared/user.type";

const createAdmin = async (): Promise<void> => {
    console.log('Script start')
  try {
    const fullName = await input({
      message: "Celé jméno:",
      required: true,
    });

    const username = await input({
      message: "Uživatelské jméno:",
      required: true,
    });

    const userPassword = await password({
      message: "Heslo:",
      mask: "*",
    });

    if (userPassword.length < 8) {
      throw new Error("Heslo musí mít alespoň 8 znaků.");
    }

    const data: UserCreate = {
      fullName: fullName,
      username: username,
      password: userPassword,
      role: "admin",
      barcode: null,
    };

    await createNewUser(data);

    console.log("Administrátor byl úspěšně vytvořen.");
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await database.end();
  }
};

createAdmin();