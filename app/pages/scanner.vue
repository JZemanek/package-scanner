<template>
    <div class="wrapper">
        <div class="overlay"></div>
        <div class="scan-warning-modal">
            <div class="modal-header">
                <h1>Pozor! Duplicitní balík!</h1>
            </div>
            <div class="modal-body">
                <p>Objednávka č. <span class="order-no">123456789</span> je již označena jako <span
                        class="order-status">zpracovaná.</span></p>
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
    </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.wrapper {
    width: 100%;
    max-width: 1200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.scan-warning-modal {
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

.scan-warning-modal div {
    height: 100%;
}


.scan-warning-modal .modal-body .order-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    width: 100%;
    margin-top: 0.6rem
    ;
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
</style>