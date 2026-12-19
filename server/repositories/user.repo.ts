import type { User } from '../../shared/user.type.ts'
import database from '../utils/db';

export const findUserByUsername = async (username: string) => {
    const db = database;
    const query = `SELECT uuid, fullName, role, username, created_at, updated_at, password FROM users WHERE username = ?`;

    const result = db.prepare(query).all(username);

};