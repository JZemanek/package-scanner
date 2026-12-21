import type {
  CreateUserDbData,
  UserFullDbData,
} from "~~/server/types/user.type.ts";
import database from "../utils/db.ts";

export const findUserByUsername = async (
  username: string,
): Promise<UserFullDbData | null> => {
  const query = `SELECT 
        uuid,
        full_name AS "fullName",
        role,
        username,
        password_hash AS "passwordHash",
        barcode_hash AS "barcodeHash",
        created_at AS "createdAt",
        updated_at AS "updatedAT"
        FROM users WHERE username = $1`;

  const result = await database.query<UserFullDbData>(query, [username]);

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  const user: UserFullDbData = {
    uuid: row.uuid,
    fullName: row.fullName,
    role: row.role,
    username: row.username,
    passwordHash: row.passwordHash,
    barcodeHash: row.barcodeHash,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };

  return user;
};

export const findUserByBarcodeHash = async (
  barcodeHash: string,
): Promise<UserFullDbData | null> => {
  const query = `SELECT 
        uuid,
        full_name AS "fullName",
        role,
        username,
        password_hash AS "passwordHash",
        barcode_hash AS "barcodeHash",
        created_at AS "createdAt",
        updated_at AS "updatedAT",
        FROM users WHERE barcode_hash = $1`;

  const result = await database.query<UserFullDbData>(query, [barcodeHash]);

  const row = result.rows[0];

  if (!row) {
    return null;
  }

  const user: UserFullDbData = {
    uuid: row.uuid,
    fullName: row.fullName,
    role: row.role,
    username: row.username,
    passwordHash: row.passwordHash,
    barcodeHash: row.barcodeHash,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };

  return user;
};

export const addNewUser = async (
  data: CreateUserDbData,
): Promise<void> => {
  const query = `
    INSERT INTO users (
      full_name,
      role,
      username,
      password_hash,
      barcode_hash
    )
    VALUES ($1, $2, $3, $4, $5);
  `;

  const queryData = [
    data.fullName,
    data.role,
    data.username,
    data.passwordHash,
    data.barcodeHash,
  ];

  const result = await database.query(query, queryData);

  if (result.rowCount !== 1) {
    throw new Error(
      "Nepodařilo se vytvořit uživatele.",
    );
  }
};