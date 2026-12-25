<template>
    <div>
        <NavbarMenu  />
        <div class="wrapper">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">

const eshopStore = useEshopsStore();

await callOnce("eshops", async () => eshopStore.loadEshops());
eshopStore.setEshopData(eshopStore.eshopsList[0] !!);

</script>

<style scoped>
.wrapper {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
</style>