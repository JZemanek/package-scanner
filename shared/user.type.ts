export type User = {
  uuid: string;
  fullName: string;
  role: string;
  username: string;
  password: string;
  barcode: string;
  createdAt: string;
  updatedAt: string;
};

export type UserCreate = {
  role: string;
  username: string;
  password: string;
  barcode: string | null;
  fullName: string;
};

export type UserResponse = {
  fullname: string;
  username: string;
  role: string;
};