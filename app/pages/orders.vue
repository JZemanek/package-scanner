<template>
  <div class="wrapper">
    <div class="filter-wrapper">
      <div class="input-col">
        <label for="filer_order_no">Číslo objednávky</label>
        <input id="filer_order_no" type="text" placeholder="Číslo objednávky" v-model="filter.orderNumber" />
      </div>
      <div class="input-col">
        <label for="filter_name">Jméno zákazníka</label>
        <input id="filter_name" type="text" placeholder="Jméno zákazníka" v-model="filter.customerName" />
      </div>
      <div class="input-col">
        <label for="filter_email">Email zákazníka</label>
        <input id="filter_email" type="text" placeholder="Email" v-model="filter.customerEmail" />
      </div>
      <div class="input-col">
        <label for="filter_tel">Tel. číslo zákazníka</label>
        <input id="filter_tel" type="text" placeholder="Tel. číslo" v-model="filter.customerTel" />
      </div>
      <div class="input-col">
        <label for="filter_shipment_no">Číslo zásilky</label>
        <input id="filter_shipment_no" type="text" placeholder="Číslo zásilky" v-model="filter.shipmentNumber" />
      </div>



      <div class="input-col">
        <label for="filter_status">Stav objednávky</label>
        <select id="filter_status" v-model="filter.status">
          <option value="0" class="option-placeholder" selected>Vše</option>
          <option v-for="status in statuses" :key="status" :value="status">
            {{ status }}
          </option>
        </select>
      </div>

      <div class="input-col">
        <label for="filter_delivery_type">Dopravce</label>
        <select id="filter_delivery_type" v-model="filter.deliveryId">
          <option value="0" class="option-placeholder" selected>Vše</option>
          <option v-for="delivery in deliveries" :key="delivery.uuid" :value="delivery.uuid">
            {{ delivery.deliveryType }}
          </option>
        </select>
      </div>
      <div class="input-col">
        <label for="filter_eshops">Eshop</label>
        <select id="filter_eshops" v-model="filter.eshopId">
          <option value="0" class="option-placeholder" selected>Vše</option>
          <option v-for="eshop in eshops" :key="eshop.uuid" class="option-placeholder" :value="eshop.uuid">
            {{ eshop.name }}
          </option>
        </select>
      </div>
      <div class="input-col">
        <label for="filter_been_scanned">Bylo naskenováno</label>
        <select id="filter_been_scanned" v-model="filter.scanned">
          <option value="" class="option-placeholder" selected>Vše</option>
          <option value="0" class="option-placeholder">Ne</option>
          <option value="1" class="option-placeholder">Ano</option>
        </select>
      </div>
      <div class="input-col">
        <label for="filter_scanned_by">Kdo naskenoval</label>
        <select id="filter_scanned_by">
          <option value="0" class="option-placeholder">Vše</option>

        </select>
      </div>
    </div>
    <OrdersTable :orders="orders" />
  </div>
</template>

<script lang="ts" setup>
import type { EshopResponse, FilterEshop } from "~~/shared/eshop.type";
import type { OrderFilter, OrderTableResponse } from "../../shared/order.type";
import type { Delivery } from "../../shared/delivery.type";
import { returnAllOrders } from "~/api/order.api";

const eshopStore = useEshopsStore();

const deliveries = ref<Delivery[]>([
  {
    uuid: "78945612",
    deliveryType: "PPL",
  },
  {
    uuid: "1324564987",
    deliveryType: "Balíkovna",
  },
]);

const eshops = ref<FilterEshop[]>(eshopStore.getAllEshops());
const statuses = ref<[]>([]);
const orders = ref<OrderTableResponse[]>([]);

const filter = ref<OrderFilter>(
  {
    uuid: undefined,
    orderNumber: undefined,
    shipmentNumber: undefined,
    deliveryId: '0',
    customerName: undefined,
    customerEmail: undefined,
    customerTel: undefined,
    scanned: '',
    scannedBy: undefined,
    status: '0',
    eshopId: '0'
  }
);

onMounted( async () => {
  orders.value = await returnAllOrders(); 
});
</script>

<style scoped>
.wrapper {
  width: 100%;
  max-width: 1300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.filter-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
  margin-top: 1.8rem;
  width: 100%;
  height: 100%;
  gap: 1rem;
}

input,
select {
  width: 200px;
  padding: 0.4rem 0.6rem;
  border-radius: 50px;
  border: 1px solid var(--color-primary);
  background-color: transparent;
  outline: none;
  font-size: 1.1rem;
}

input:focus,
select:focus {
  box-shadow: 0 0 10px 0 var(--color-primary);
}

.input-col {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
</style>
