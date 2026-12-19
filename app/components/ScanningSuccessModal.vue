<template>
    <div class="scan-success-modal">
        <div class="modal-header">
            <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="m7 12 3.5 3.5L17 9" />
            </svg>
            <h1>Balík úspěšně naskenován.</h1>
        </div>
        <div class="modal-body">
            <p>Číslo objednávky: <span class="order-no">{{ props.orderNumber }}</span></p>
            <p>Číslo zásilky: <span class="shipment-no">{{ props.shipmentNumber }}</span></p>
        </div>
        <div class="modal-footer">
            <svg width="150" height="150" viewBox="0 0 40 40">
                <circle class="ring-background" cx="20" cy="20" r="17" />

                <circle class="ring-progress" cx="20" cy="20" r="17" pathLength="100" transform="rotate(-90 20 20)" />

                <text x="20" y="20" text-anchor="middle" dominant-baseline="central" class="ring-text">
                    {{ countdown }}
                </text>
            </svg>
        </div>
        <audio autoplay>
            <source src="../assets/success_sound.mp3" type="audio/mp3">
        </audio>
    </div>
</template>

<script setup lang="ts">

const props = defineProps<{
    orderNumber: number | null;
    shipmentNumber: string | null
}>();


const countdown = ref(5);

onNuxtReady(() => {
    const startCountdown = () => {
        countdown.value = 5;

        const timer = setInterval(() => {
            countdown.value--;

            if (countdown.value <= 0) {
                clearInterval(timer);
            }
        }, 1000);
    };

    startCountdown();
});
</script>

<style scoped>
.scan-success-modal {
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

.modal-header {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 0.6rem;
}

.modal-header svg {
    color: var(--color-success);
}

.modal-body {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    padding-top: 2rem;
}

.scan-success-modal div {
    height: 100%;
    width: 100%;
}

.modal-footer {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-bottom: 30px;
    width: 100%;
}

.order-no,
.shipment-no {
    font-weight: 600;
    font-family: Arial, Helvetica, sans-serif;
    color: rgb(0, 0, 0);
}



.ring-background,
.ring-progress {
    fill: none;
    stroke-width: 3;
}

.ring-background {
    stroke: #dddddd;
}

.ring-progress {
    stroke: #22c55e;
    stroke-dasharray: 100;
    animation: countdown 5s linear forwards;
}

.ring-text {
    font-size: 16px;
    font-weight: 500;
    fill: currentColor;
}

@keyframes countdown {
    from {
        stroke-dashoffset: 0;
    }

    to {
        stroke-dashoffset: 100;
    }
}
</style>