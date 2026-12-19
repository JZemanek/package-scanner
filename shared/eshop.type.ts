export type Eshop = {
  uuid: string;
  eshopName: string;
  shortcut: string;
  createdAt: string;
  updatedAt: string;
};

export type EshopCreate = {
  eshopName: string;
  eshopColor: string;
  shortcut: string
};
