<template>
        <div class="scan-alert-modal">
            <div class="modal-header">
                <h1>Pozor! Duplicitní balík!</h1>
            </div>
            <div class="modal-body">
                <p>Objednávka č. <span class="order-no">{{ props.orderNumber }}</span>.</p>
                <div class="order-grid">
                        <p>Datum objednávky: <span class="order-date">1.1.2027</span></p>

                        <p>Datum změny stavu: <span class="order-status-update">3.1.2027</span></p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="modal-btn">Beru na vědomí</button>
                <a class="modal-btn">Otevřít objednávku</a>
            </div>

        </div>
</template>

<script setup lang="ts">
    const props = defineProps<{
        orderNumber: number
    }>();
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
    max-height: 600px;;
    background-color: #CC1010;
    border-radius: 15px;
    padding: 0.6rem;

    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    z-index: 999;
}

.modal-header {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
}

.modal-body {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
}

.scan-alert-modal div {
    height: 100%;
}


.scan-alert-modal .modal-body .order-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
    margin-top: 0.6rem
    ;
}

.modal-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    gap: 2rem;
}

.modal-btn {
    background-color: transparent;
    padding: 0.6rem 0.8rem;
    border: 1px solid white;
    border-radius: 5px;
    box-shadow: 0 0 5px 0 rgba(255, 255, 255, 0.3);
    color: white;
    font-weight: bold;
    width: 200px;
    cursor: pointer;
    font-size: 1rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 1.5rem;
}

.order-no{
    font-weight: 600;
}
</style>