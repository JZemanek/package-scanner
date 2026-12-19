<template>
    <div class="scan-warning-modal">
        <div class="modal-header">
            <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">

                <path d="M10.3 3.9a2 2 0 0 1 3.4 0l8 14
        A2 2 0 0 1 20 21H4a2 2 0 0 1-1.7-3.1Z" />
                <path d="M12 9v5" />
                <circle cx="12" cy="17.5" r=".9" fill="currentColor" stroke="none" />

            </svg>
            <h1>Balík úspěšně naskenován.</h1>
            <h1><span style="color: var(--color-alert)">Pozor!</span></h1>
            <h2>Objednávka nemá stav "zpracována"!</h2>
        </div>
        <div class="modal-body">
            <div class="body-grid">
                <div>
                    <p>Číslo objednávky:</p>
                    <p>Číslo zásilky:</p>
                </div>
                <div>
                    <p class="order-no">{{ props.orderNumber }}</p>
                    <p class="shipment-no">{{ props.shipmentNumber }}</p>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button type="button" class="modal-btn" @click="closeModal">Beru na vědomí</button>
            <a href="https://vcelikramek.cz?obj=123456789" target="_blank" class="modal-btn">Nastavit stav</a>
        </div>
        <audio autoplay>
        <source src="../assets/warning_sound.wav" type="audio/wav" >
        </audio>
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    orderNumber: number | null;
    shipmentNumber: string | null
}>();

const emit = defineEmits<{
    close: []
}>();

const closeModal = () => {
    emit('close');
};

</script>

<style scoped>
.scan-warning-modal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90%;
    height: 90%;
    max-width: 700px;
    max-height: 600px;

    background-color: #FFFFFF;
    border-radius: 15px;
    padding: 0.6rem;
    box-shadow: 0 0 20px 10px rgba(65, 65, 65, 0.5);

    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    z-index: 999;
}

.scan-warning-modal div {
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
    color: var(--color-warning);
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

.modal-body .body-grid div{
    display: flex;
    flex-direction: column;
}


.modal-body .body-grid div p {
    width: 150px;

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
    border: 1px solid var(--color-warning);
    border-radius: 10px;
    box-shadow: 0 0 5px 0 var(--color-warning);
    color: var(--color-warning);
    font-weight: bold;
    width: 200px;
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
    background-color: var(--color-warning);
    border-radius: 10px;
    transform-origin: left bottom;
    transform: scaleX(0);
    transition: transform 0.3s ease;
    z-index: -1;
}

.modal-btn:hover::after {
    transform: scaleX(1);
}

.order-no {
    font-weight: 600;
}
</style>