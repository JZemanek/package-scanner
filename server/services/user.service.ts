import type { UserCreate } from "~~/shared/user.type.ts";
import argon2 from "argon2";
import type { CreateUserDbData } from "../types/user.type.ts";
import { addNewUser } from "../repositories/user.repo.ts";

export const createNewUser = async (
  data: UserCreate,
): Promise<void> => {
  if (!data) {
    throw new Error("Nebyla zadána data uživatele.");
  }

  let barcodeHash: string | null;

  const passwordHash = await hashString(data.password);

  if (data.barcode !== null) {
    barcodeHash = await hashString(data.barcode);
  } else {
    barcodeHash = null;
  }

  const createData: CreateUserDbData = {
    username: data.username,
    role: data.role,
    passwordHash: passwordHash,
    barcodeHash: barcodeHash,
    fullName: data.fullName,
  };

  await addNewUser(createData);
};

const hashString = async (password: string): Promise<string> => {
  return await argon2.hash(password);
};