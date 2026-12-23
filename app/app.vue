<template>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
</template>
<script setup lang="ts">
import { useEshopsStore } from './stores/Eshops.store';



const eshopStore = useEshopsStore();

useHead(() => {
    const eshop = eshopStore.getEshopData();

    return {
        htmlAttrs: {
            "data-eshop": eshop?.uuid,
            style: {
                "--color-primary": eshop?.color,
                "--color-primary-alpha": eshop?.color
                    ? `${eshop.color}33`
                    : undefined,
            }
        }
    };
});
</script>
