export type CreateUserDbData = {
  username: string;
  role: string;
  passwordHash: string;
  barcodeHash: string | null;
  fullName: string;
};

export type UserFullDbData = {
  uuid: string;
  fullName: string;
  role: string;
  username: string;
  passwordHash: string;
  barcodeHash: string | null;
  createdAt: string;
  updatedAt: string;
};
