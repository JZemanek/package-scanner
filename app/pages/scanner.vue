<template>
    <div class="wrapper">
        <button @click="showSuccessModal">Show success modal</button>
        <div v-if="isAlertShow || isSuccessShow || isStatusWarnShow" class="overlay"></div>
        <ScanningAlertModal v-if="isAlertShow" :order-number="orderNumber" />
        <ScanningSuccessModal v-if="isSuccessShow" :order-number="orderNumber" :shipment-number="shipmentNumber" />
        <ScanningWarningModal v-if="isStatusWarnShow" :order-number="orderNumber" :shipment-number="shipmentNumber" />
    </div>
</template>

<script setup lang="ts">
import ScanningAlertModal from '~/components/ScanningAlertModal.vue';
import ScanningSuccessModal from '~/components/ScanningSuccessModal.vue';
import ScanningWarningModal from '~/components/ScanningWarningModal.vue';

const orderNumber = ref<number>(123456789);
const shipmentNumber = ref<string>('123456789123')

const isAlertShow = ref<boolean>(false);
const isSuccessShow = ref<boolean>(false);
const isStatusWarnShow = ref<boolean>(false);


    const showSuccessModal = async () => {
        // const data = await getData(); // get data by api
        // orderNumber.value = data.orderNumber;
        // shipmentNumber.value = data.shipmentNumber;
        isStatusWarnShow.value = true;
        setTimeout(() => {
            isSuccessShow.value = false;
        }, 5000)
    };


</script>

<style scoped>
.wrapper {
    width: 100%;
    max-width: 1200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 998;
}
</style>