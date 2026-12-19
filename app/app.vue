<template>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
</template>
<script setup lang="ts">
import { useSelectedEshop } from './stores/SelectedEshop.store';



const eshopStore = useSelectedEshop();

useHead({
    htmlAttrs: {
        "data-eshop": computed(() => String(eshopStore.getEshopId()))
    }
});
</script>