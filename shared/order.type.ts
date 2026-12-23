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

export type FullOrder = {
  params: {
    orderList: [
      {
        invoice_url: string; // https://example.cz/invoice.php?code=abc123,
        invoice_url_html: string; // https://example.cz/invoice.php?code=abc123&out=html,
        id_order: number;
        number: number;

        customer: {
          delivery_information: {
            name: string; // "Petr Novák"
            street: string; // "Dlouhá 15"
            city: string; // "Praha"
            zip: string; // "11000"
            email: string; // "zakaznik@example.cz"
            ico: string; // ""
            dic: string; // ""
            ic_dph: string; // ""
            phone: string; // "+420000000000"
            company: string; // ""
            country_region: string; // ""
            country: string; // "CZ"
            note: string; // ""
          };
        };

        date: {
          // Datetime of created order data
          date: string; // 2026-12-07 15:30:00.000000
          timezone_type: number; // 3
          timezone: string; // "Europe/Prague"
        };

        delivery: {
          nazev_postovne: string; // Balíkovna,
          popis_postovne: string; // Doručení na adresu,
          postovne: string; // 121 - nejspíš id ??
        };

        invoice_number: number; //2026001542
        invoice_hash: string;
        invoice_type: string; //Faktura
        invoice_variable_symbol: number; //2026001542
        invoice_date_taxable_supply: string; // 07.12.2026
        invoice_date_exposure: string; // 07.12.2026
        invoice_date_due: string; // 07.12.2026

        postage_vat: number; //21
        is_html5: boolean; // true
        created: {
          date: string; //2026-12-07 15:30:00.000000
          timezone_type: number; // 3
          timezone: string; //  Europe/Prague
        };

        id_delivery: number; //0
        delivery_id_new: number; // 0
        delivery_type: number;
      },
    ];
  };
};

/*
Full order API response.

{
    "success": true,
    "report": "",
    "redirect_url": false,
    "params": {
        "orderList": [
            {
                "invoice_url": "https://example.cz/invoice.php?code=abc123",
                "invoice_url_html": "https://example.cz/invoice.php?code=abc123&out=html",
                "gateway_payment_state": "paid",
                "selected_currency": {
                    "code": "CZK",
                    "exchangeRate": 1
                },
                "isBlacklisted": false,
                "id_order": 1542,
                "id_nove_order": 0,
                "number": "2026001542",
                "origin": {
                    "source": 0,
                    "cash_name": "",
                    "ip_address": "192.0.2.1",
                    "ip_host": "",
                    "date": {
                        "date": "2026-12-07 15:30:00.000000",
                        "timezone_type": 3,
                        "timezone": "Europe/Prague"
                    }
                },
                "customer": {
                    "delivery_information": {
                        "name": "Petr Novák",
                        "street": "Dlouhá 15",
                        "city": "Praha",
                        "zip": "11000",
                        "email": "zakaznik@example.cz",
                        "ico": "",
                        "dic": "",
                        "ic_dph": "",
                        "phone": "+420000000000",
                        "company": "",
                        "country_region": "",
                        "country": "CZ",
                        "note": ""
                    },
                    "billing_information": {
                        "name": "",
                        "street": "",
                        "city": "",
                        "zip": "",
                        "email": "",
                        "ico": "",
                        "dic": "",
                        "ic_dph": "",
                        "phone": "",
                        "company": "",
                        "country_region": "",
                        "country": "",
                        "note": ""
                    },
                    "id_customer": null
                },
                "row_list": [
                    {
                        "product_number": "PROD-001",
                        "product_name": "Produkt A",
                        "variant_description": "",
                        "price_per_unit": 1000,
                        "price_per_unit_with_vat": 1210,
                        "price_vat": 210,
                        "price_total": 2000,
                        "price_total_vat": 420,
                        "price_total_with_vat": 2420,
                        "vat": 21,
                        "count": 2,
                        "unit": "ks",
                        "delivery_surcharge": 0,
                        "delivery_surcharge_vat": 0,
                        "delivery_surcharge_with_vat": 0,
                        "delivery_surcharge_total": 0,
                        "delivery_surcharge_total_vat": 0,
                        "delivery_surcharge_total_with_vat": 0,
                        "delivery_surcharge_description": "",
                        "weight": 0,
                        "free_delivery": 0,
                        "bazaar": 0,
                        "travel_service": 0,
                        "additional_text": "",
                        "additional_file": "",
                        "product_id": 25,
                        "variant_id": 0,
                        "db_ref_id_nove": 1,
                        "product_unique_key": "",
                        "isPriplatekIncluded": 0,
                        "priceTotalNoSurcharge": 2000,
                        "priceTotalNoSurchargeWithVat": 2420,
                        "pricePerUnitNoSurcharge": 1000,
                        "pricePerUnitNoSurchargeWithVat": 1210,
                        "priceTotalVatNoSurcharge": 420
                    }
                ],
                "total_per_vat": {
                    "21": {
                        "price": 2100,
                        "price_with_vat": 2541,
                        "price_vat": 441,
                        "vat": 21
                    }
                },
                "discount": 0,
                "discount_value": 0,
                "discount_per_vat": [],
                "customerDiscountPercentage": 0,
                "total": {
                    "price": 2100,
                    "price_with_vat": 2541,
                    "price_vat": 441,
                    "vat": 0
                },
                "delivery": {
                    "nazev_postovne": "Balíkovna",
                    "popis_postovne": "Doručení na adresu",
                    "postovne": 121
                },
                "payment": {
                    "nazev_platba": "Platba kartou",
                    "popis_platba": "",
                    "castka_platba": 0,
                    "is_payed_with_cash": false,
                    "homecredit": "n"
                },
                "invoice_number": "2026001542",
                "invoice_hash": "abc123",
                "invoice_type": "Faktura",
                "invoice_variable_symbol": "2026001542",
                "internal_note": "",
                "invoice_date_taxable_supply": "07.12.2026",
                "invoice_date_exposure": "07.12.2026",
                "invoice_date_due": "07.12.2026",
                "is_vat_payer": true,
                "is_price_with_vat": 1,
                "postage_vat": 21,
                "is_html5": true,
                "rounding_remainder": 0,
                "total_delivery": {
                    "price": 100,
                    "price_with_vat": 121,
                    "price_vat": 21,
                    "vat": 21
                },
                "total_payment": {
                    "price": 0,
                    "price_with_vat": 0,
                    "price_vat": 0,
                    "vat": 21
                },
                "form_data": [
                    ""
                ],
                "own_item1": "",
                "own_item2": "",
                "state_changes_history": "",
                "id_order_state": 524,
                "idOrderState": "550e8400-e29b-41d4-a716-446655440000",
                "zaplaceno": "a",
                "gopay_zaplaceno": "n",
                "created": {
                    "date": "2026-12-07 15:30:00.000000",
                    "timezone_type": 3,
                    "timezone": "Europe/Prague"
                },
                "code1": "",
                "code2": "",
                "code3": "",
                "code4": "",
                "code5": "",
                "invoice_note": "",
                "id_delivery": 0,
                "delivery_id_new": 0,
                "delivery_type": "",
                "currencyList": {},
                "idPayment": 0
            }
        ]
    }
}
*/

export type LocalDbOrder = {
  uuid: number;

  externalId: number;
  orderNumber: number;

  shipmentNumber: string | null;

  customerName: string;
  customerEmail: string;
  customerTel: string;

  invoiceUrl: string | null;

  scanned: boolean;
  userId: string | null;

  orderDate: Date;
  scanDate: Date | null;

  shipLabelPrinted: boolean | null;

  createdAt: Date;
  updatedAt: Date;
};

export type OrderTableResponse = {
  orderNo: string;
  customerName: string;
  customerEmail: string;
  customerTel: string;
  delivery: {
    uuid: string;
    name: string;
  };
  shipmentNo: string | null;
  orderDate: string;
  scanDate: string | null;
  scannedBy: string | null;
  scanned: boolean;
  eshop: {
    uuid: string;
    name: string;
    shortcut: string;
    color: string;
  };
  status: {
    uuid: string;
    name: string;
  };
};

export type OrderFilter = {
  uuid?: string;
  orderNumber?: number;

  shipmentNumber?: string | null;
  deliveryId?: string;

  customerName?: string;
  customerEmail?: string;
  customerTel?: string;

  scanned: string;
  scannedBy?: string;

  eshopId?: string;

  status?: string;
};
