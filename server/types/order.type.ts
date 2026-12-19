export type SyncOrderDbData = {
  eshopId: string;
  orderNumber: number;
  customerName: string;
  customerEmail: string;
  customerTel: string;
  invoiceUrl: string | null;

  deliveryMethodId: string | null;
  trackingNumber: string | null;

  orderDate: Date;
};
