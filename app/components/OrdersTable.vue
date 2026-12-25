import { OrderTableResponse } from '../../shared/order.type';
<template>
    <div class="wrapper">
        <table class="orders-table">
            <thead>
                <tr class="table-row">
                    <th>Číslo objednávky</th>
                    <th>Zákazník</th>
                    <th>Email</th>
                    <th>Tel.</th>
                    <th>Dopravce</th>
                    <th>Číslo zásilky</th>
                    <th>Datum objednání</th>
                    <th>Datum skenování</th>
                </tr>
            </thead>
            <tbody class="table-row">
                <tr v-for="order in orders" :key="order.orderNo">
                    <td>{{ order.orderNo }}</td>
                    <td>{{ order.customerName }}</td>
                    <td>{{ order.customerEmail }}</td>
                    <td>{{ order.customerTel.includes('+420') ?
                        order.customerTel.split('+420')[1] :
                        order.customerTel }}
                    </td>
                    <td>{{ order.delivery.name }}</td>
                    <td>{{ order.shipmentNo ?? '' }}</td>
                    <td>{{ `${new Date(order.orderDate).toLocaleDateString()} ${new
                        Date(order.orderDate).toLocaleTimeString()}` }}</td>
                    <td>{{ order.scanDate ? `${new Date(order.scanDate).toLocaleDateString()} ${new
                        Date(order.scanDate).toLocaleTimeString()}` : '' }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import type { OrderTableResponse } from '~/../shared/order.type';

const props = defineProps<{
    orders: OrderTableResponse[]
}>();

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

.orders-table {
    width: 100%;
    border-collapse: collapse;
    border: 0;
    margin-top: 1rem;
    font-size: 0.9rem;
    margin-bottom: 2rem;

    --color-table-lines: #c7c7c7;
}

.orders-table tr {
border-bottom: 1px solid var(--color-primary);
}

.orders-table thead tr th {
    padding: 1.2rem 0;
    border: 0;
    border-right: 1px solid var(--color-table-lines);
}

.orders-table thead tr th:nth-last-child(1){
    border: none;
}

.orders-table tbody tr {
    align-items: center;
    justify-content: center;
}

.orders-table tbody tr td {
    padding: 0.6rem 0.4rem;
    align-self: center;
    border: none;
    text-align: center;
    text-wrap: nowrap;

    border-left: 1px solid var(--color-table-lines);
}

    .orders-table tbody tr td:nth-child(1){
        border-left: none;
    }
</style>