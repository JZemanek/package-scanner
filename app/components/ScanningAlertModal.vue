<template>
    <div class="scan-alert-modal">
        <div class="modal-header">
            <h1>Pozor! Duplicitní balík!</h1>
            <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">

                <circle cx="12" cy="12" r="10" />
                <path d="m8 8 8 8M16 8l-8 8" />

            </svg>
        </div>
        <div class="modal-body">

            <div class="body-grid">
                <div>
                    <p>Číslo objednávky:</p>
                    <p>Číslo zásilky:</p>
                    <span class="divider" />
                    <p>Datum objednávky:</p>
                    <p>Datum zpracování:</p>
                </div>
                <div>
                    <p class="order-no">{{ props.orderNumber }}</p>
                    <p class="shipment-no">{{ props.shipmentNumber }}</p>
                    <span class="divider" />
                    <p class="order-no">{{ props.orderDate }}</p>
                    <p class="shipment-no">{{ props.orderStatusDate }}</p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="modal-btn" @click="closeModal">Beru na vědomí</button>
                <a class="modal-btn">Otevřít objednávku</a>
            </div>
        </div>
        <audio autoplay>
            <source src="../assets/danger_sound.mp3" type="audio/mp3">
        </audio>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    orderNumber: number | null,
    shipmentNumber: string,
    orderDate: string | null,
    orderStatusDate: string | null
}>();

const emit = defineEmits<{
    close: []
}>();

const closeModal = () => {
    emit('close');
};

</script>

<style scoped>
.scan-alert-modal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    height: 90%;
    max-width: 700px;
    max-height: 600px;
    ;
    background-color: #FFFFFF;
    border-radius: 15px;
    padding: 0.6rem;

    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    z-index: 999;
}

.scan-alert-modal div {
    height: 100%;
    width: 100%;
}

.modal-header {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 0.6rem;
    height: fit-content;
}

.modal-header svg {
    color: var(--color-alert);
}

.modal-body {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    padding-top: 2rem;
}

.body-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.body-grid .divider {
    margin-top: 0.6rem;
    margin-bottom: 0.6rem;
}

.modal-body .body-grid div {
    display: flex;
    flex-direction: column;
}



.modal-body .body-grid div:nth-child(1) {
    align-items: flex-end;
}

.modal-footer {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-bottom: 30px;
    width: 100%;
}



.modal-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    gap: 2rem;
}

.modal-btn {
    position: relative;
    background-color: transparent;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--color-alert);
    border-radius: 10px;
    box-shadow: 0 0 5px 0 var(--color-alert);
    color: var(--color-alert);
    font-weight: bold;
    width: 220px;
    cursor: pointer;
    font-size: 1.1rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1.5rem;
    transition: color 0.3s ease;
}

a.modal-btn {
    text-decoration: none;
}

.modal-btn:hover {
    color: #FFFFFF;
}

.modal-btn::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-alert);
    border-radius: 10px;
    transform-origin: left bottom;
    transform: scaleX(0);
    transition: transform 0.3s ease;
    z-index: -1;
}

.modal-btn:hover::after {
    transform: scaleX(1);
}

.order-no,
.shipment-no {
    font-weight: 600;
}
</style>