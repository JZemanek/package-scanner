import type { CreateUserDbData } from "~~/server/types/user.type";
import database from "~~/server/utils/db";

export const findUserByUsername = (username: string) => {
  const query = `SELECT 
        uuid,
        full_name AS fullName,
        role,
        username,
        created_at AT createdAt,
        updated_at AS updatedAT,
        password_hash
        FROM users WHERE username = ?`;

  const result = database.prepare(query).get(username);
};

export const addNewUser = (data: CreateUserDbData) => {
  const query = `INSERT INTO users VALUES(?,?,?,?,?);`;

  const stmt = database.prepare(query);
  const result = stmt.run(
    data.uuid,
    data.fullName,
    data.role,
    data.username,
    data.passwordHash,
  );

  return result.changes === 1;
};
