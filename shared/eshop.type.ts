export type Eshop = {
  uuid: string;
  eshopName: string;
  shortcut: string;
  createdAt: string;
  updatedAt: string;
};

/* export type EshopCreate = {
  eshopName: string;
  eshopColor: string;
  shortcut: string;
};
 */
export type EshopResponse = {
  uuid: string;
  name: string;
  color: string;
  shortcut: string;
};

export type FilterEshop = {
  uuid: string;
  name: string;
};
