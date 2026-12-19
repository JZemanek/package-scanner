import { NavbarMenu, Html } from '../../.nuxt/components';
<template>
    <div>
        <NavbarMenu />
        <div class="wrapper">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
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