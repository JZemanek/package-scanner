import argon2 from "argon2";
import { createHash } from "node:crypto";
import {
  findUserByBarcodeHash,
  findUserByUsername,
} from "../repositories/user.repo";

export const authenticateByPassword = async (
  username: string,
  password: string,
) => {
  const user = await findUserByUsername(username);

  if (!user) {
    return null;
  }

  const isValid = await argon2.verify(
    user.passwordHash,
    password,
  );

  if (!isValid) {
    return null;
  }

  return {
    uuid: user.uuid,
    username: user.username,
    fullName: user.fullName,
    role: user.role,
  };
};

export const authenticateByBarcode = async (
  barcode: string,
) => {
  const hash = createHash("sha256")
    .update(barcode)
    .digest("hex");

  const user = await findUserByBarcodeHash(hash);

  if (!user) {
    return null;
  }

  return {
    uuid: user.uuid,
    username: user.username,
    fullName: user.fullName,
    role: user.role,
  };
};