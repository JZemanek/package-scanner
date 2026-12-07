/**
 * Order entity represent each order in eshop.
 * @param orderNo Number of the order. Used as ID.
 * @param status Status of the order.
 * @param orderDate When the order was created (customer make order).
 * @param scanDate When the order was packed and scanned.
 * 
 * @author Jan Zemánek
 */
export type Order = {
  orderNo: number; //Used as ID.
  status: string; //Status of the order.
  orderDate: string; //When the order was created (customer make order).
  scanDate: string; //When the order was packed and scanned.
};
