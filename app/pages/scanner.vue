<template>
    <div class="wrapper">
        <div v-if="isLoading || isSyncing" class="loader-overlay">
            <BarcodeLoader v-if="isLoading" />
            <SyncingLoader v-if="isSyncing" />
        </div>
        <button @click="syncStatuses">Synchonizovat stavy</button>
        <button @click="syncData">Synchronizovat data</button>
        <button @click="showSuccessModal">Show success modal</button>
        <button @click="showWarningModal">Show Warning modal</button>
        <button @click="showAlertModal">Show alert modal</button>
        <div v-if="isAlertShow || isSuccessShow || isStatusWarnShow" class="overlay" />
        <div class="scan-input-wrapper">
            <div class="input-mode-wrapper">
                <input id="scan-mode-switch" type="radio" name="isManualSelectActive" value="false" checked
                    @change="isManualSearch = false">
                <label id="scan-mode-label" for="scan-mode-switch">Sken</label>

                <input id="manual-mode-switch" type="radio" name="isManualSelectActive" value="true"
                    @change="isManualSearch = true">
                <label id="manual-mode-label" for="manual-mode-switch">Ručně</label>
            </div>
            <div class="input-mode-wrapper">
                <input id="shipment-code-input" ref="shipmentInput" v-model="shipmentNumber" type="text"
                    name="shipment-code" placeholder="Kód zásilky" autofocus="true" @input="checkShipment(shipmentNumber !!)">
                <button class="search-btn" :style="isManualSearch === false ? 'display: none' : ''">Hledat</button>
            </div>
        </div>
        <table class="today-packages-table">
            <thead>
                <tr>
                    <th>Číslo zásilky</th>
                    <th>Číslo objednávky</th>
                    <th>Datum objednávky</th>
                    <th>Datum skenování</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="pckg in packages" :key="pckg.packageNo">
                    <td>{{ pckg.packageNo }}</td>
                    <td>{{ pckg.orderNo }}</td>
                    <td>{{ `${pckg.orderDate.toLocaleDateString()} ${pckg.orderDate.toLocaleTimeString()}` }}</td>
                    <td>{{ `${pckg.scanDate.toLocaleDateString()} ${pckg.scanDate.toLocaleTimeString()}` }}</td>
                </tr>
            </tbody>
        </table>
        <ScanningAlertModal v-if="isAlertShow" :order-number="orderNumber" :shipment-number="shipmentNumber!"
            :order-date="orderDate" :order-status-date="orderStatusDate" @close="closeModal" />
        <ScanningSuccessModal v-if="isSuccessShow" :order-number="orderNumber" :shipment-number="shipmentNumber" />
        <ScanningWarningModal v-if="isStatusWarnShow" :order-number="orderNumber" :shipment-number="shipmentNumber"
            @close="closeModal" />
    </div>
</template>

<script setup lang="ts">
import ScanningAlertModal from '~/components/ScanningAlertModal.vue';
import ScanningSuccessModal from '~/components/ScanningSuccessModal.vue';
import ScanningWarningModal from '~/components/ScanningWarningModal.vue';
import { returnOrderByTrackingNoAndEshopId, syncOrdersForAllEshops } from '../api/order.api';
import BarcodeLoader from '~/components/BarcodeLoader.vue';
import SyncingLoader from '~/components/SyncingLoader.vue';
import { returnAllStatuses, SyncStatusesFromAllEshops } from '~/api/status.api';
import type { Status } from '~~/shared/status.type';
import type { EshopResponse } from '~~/shared/eshop.type';
import type { Delivery } from '~~/shared/delivery.type';
import type { OrderTableResponse } from '~~/shared/order.type';

type scannedPackage = {
    packageNo: string,
    orderNo: number,
    orderDate: Date,
    scanDate: Date
};

const isLoading = ref<boolean>(false);
const isSyncing = ref<boolean>(false);

const isManualSearch = ref<boolean>(false);

const orderNumber = ref<number | null>(123456789);
const shipmentNumber = ref<string | null>('')
const orderDate = ref<string | null>('10.12.2026');
const orderStatusDate = ref<string | null>('12.12.2026');

const shipmentInput = ref<HTMLInputElement | null>(null);

const isAlertShow = ref<boolean>(false);
const isSuccessShow = ref<boolean>(false);
const isStatusWarnShow = ref<boolean>(false);

const pplRegex = /^\d{11}-\d{5}$/;
const czechPostRegex = /^[A-Z]{2}\d{10}[A-Z]$/;

const eshopStore = useEshopsStore();

const selectedEshop = computed<EshopResponse>(
    () => eshopStore.getEshopData()
);

const packages: scannedPackage[] = []
const statuses = ref<Status[]>([]);
const deliveries = ref<Delivery[]>([]);


const syncData = async () => {
    try {
        isSyncing.value = true;
        const result = await syncOrdersForAllEshops();
        console.log('Sync orders result: ', result);

    } catch (error) {
        throw new Error('Error');
    } finally {
        isSyncing.value = false;
    }
};

const syncStatuses = async () => {
    try {
        isSyncing.value = true;
        const result = await SyncStatusesFromAllEshops();
        console.log('Sync result: ', result);

    } catch (error) {
        throw new Error('Error');
    } finally {
        isSyncing.value = false;
    }
};


const showSuccessModal = async () => {
    // const data = await getData(); // get data by api
    // orderNumber.value = data.orderNumber;
    // shipmentNumber.value = data.shipmentNumber;
    isAlertShow.value = false;
    isStatusWarnShow.value = false;
    isSuccessShow.value = true;
    setTimeout(() => {
        isSuccessShow.value = false;
    }, 5000);
    shipmentInput.value?.focus();
    shipmentNumber.value = '';
};

const showWarningModal = async () => {
    // const data = await getData(); // get data by api
    // orderNumber.value = data.orderNumber;
    // shipmentNumber.value = data.shipmentNumber;
    isAlertShow.value = false;
    isStatusWarnShow.value = true;
    isSuccessShow.value = false;
};

const showAlertModal = async () => {
    // const data = await getData(); // get data by api
    // orderNumber.value = data.orderNumber;
    // shipmentNumber.value = data.shipmentNumber;
    isAlertShow.value = true;
    isStatusWarnShow.value = false;
    isSuccessShow.value = false;
};

const closeModal = () => {
    isAlertShow.value = false;
    isStatusWarnShow.value = false;
    isSuccessShow.value = false;
    shipmentInput.value?.focus();
    shipmentNumber.value = '';
};

const findRightDelivery = (code: string) => {
    const checkCode = code.trim().toUpperCase();
    // return 0 or 1 where 0 = czech post and 1 = ppl
    console.log(checkCode);
    if (true) {
        return 1;
    } else if (czechPostRegex.test(checkCode)) {
        return 0;
    } else {
        return null;
    };
};

const checkShipment = async (code: string) => {
    try {
        isLoading.value = true;
        console.log('Code: ', code)
        const delivery = findRightDelivery(code);

        if (delivery === null) {
            // save problem to log and throw error
            throw new Error('Delivery not found!')
        }

        if (Number(delivery) === 0) {
            // find by czech půost api
        } else if (Number(delivery) === 1) {
            const trackingNo = code.split('-')[0]!!.trim();
            // find in db order with this tracking no.
            const orderResult = await returnOrderByTrackingNoAndEshopId(selectedEshop.value.uuid, trackingNo);

            if(orderResult.scanned === true){
                showAlertModal();
                return;
            }

            // Check actual status of the order by finding right order with eshop-rychle api with parameters before and after. Use one second before and one second after the order date
            if (!checkOrderStatus(orderResult)) {
                showWarningModal();
                return;
            } else if (checkOrderStatus(orderResult)) {
                showSuccessModal();
                return;
            }
        }

    } catch (error) {
        throw error;
    } finally {
        isLoading.value = false;
    }
}

const checkOrderStatus = (order: OrderTableResponse): boolean => {
    const status = order.status.uuid;
    
    if (status !== '18128304-85b7-11ec-92ce-55226c943137') {
        return false;
    }
    return true;
};

onMounted(async () => {
if(statuses.value.length === 0){
    statuses.value = await returnAllStatuses();
}

console.log(statuses.value)
});

</script>

<style scoped>
.wrapper {
    width: 100%;
    max-width: 1200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.barcode-wrapper {
    display: flex;
    align-items: center;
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

.scan-input-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    height: 100%;
    margin: 0 auto;
}


.input-mode-wrapper {
    display: flex;
    flex-direction: row;
    justify-content: center;
    width: 100%;
    margin-top: 1rem;
    margin-bottom: 1rem;
}

#shipment-code-input {
    padding: 0.6rem 0.8rem;
    width: 350px;
    border-radius: 50px;
    border: 1px solid var(--color-primary);
    background-color: transparent;
    outline: none;
    font-size: 1.1rem;
    background-color: var(--color-primary-alpha);
}

#shipment-code-input:focus {
    box-shadow: 0 0 10px 0 var(--color-primary);
}

.input-mode-wrapper input[type=radio] {
    position: absolute;
    width: 0;
    height: 0;
    top: 0;
    left: 0;
}

#scan-mode-label,
#manual-mode-label {
    padding: 0.4rem 0.6rem;
    border: 1px solid var(--color-primary);
    border-radius: 10px;
    width: 80px;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    background-color: var(--color-primary-alpha);
    transition: background-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
    cursor: pointer;

    font-size: 1.1rem;
}

#scan-mode-label {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
}

#manual-mode-label {
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
}

#scan-mode-switch:checked+#scan-mode-label,
#manual-mode-switch:checked+#manual-mode-label {
    background-color: var(--color-primary);
    box-shadow: 0 0 10px 0 var(--color-primary);
    color: #ffffff
}

.search-btn {
    position: relative;
    background-color: transparent;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--color-primary);
    border-radius: 10px;
    box-shadow: 0 0 5px 0 var(--color-primary);
    color: var(--color-primary);
    font-weight: bold;
    width: fit-content;
    cursor: pointer;
    font-size: 1.1rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1.5rem;
    transition: color 0.3s ease;
    margin-left: 1rem;
}

a.search-btn {
    text-decoration: none;
}

.search-btn:hover {
    color: #FFFFFF;
}

.search-btn::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-primary);
    border-radius: 10px;
    transform-origin: left bottom;
    transform: scaleX(0);
    transition: transform 0.3s ease;
    z-index: -1;
}

.search-btn:hover::after {
    transform: scaleX(1);
}

.today-packages-table {
    width: 100%;
    max-width: 1200px;
    border-collapse: collapse;
}

.today-packages-table th,
.today-packages-table td {
    padding: 0.4rem;
    text-align: center;
}

.today-packages-table tr {
    border-bottom: 1px solid #000;
    transition: all 0.3s ease;
}

.today-packages-table tr:nth-of-type(even) {
    background-color: var(--color-primary-alpha);
}

.today-packages-table tbody tr {
    position: relative;
}

.today-packages-table tbody tr:hover::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.1);
    transition: background-color 0.3s ease-in-out;
}

.loader-overlay {
    position: fixed;
    inset: 0;
    z-index: 999;

    display: flex;
    justify-content: center;
    align-items: center;

    background-color: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(6px);
}
</style>