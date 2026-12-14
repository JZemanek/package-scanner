<template>
        <div class="wrapper">
            <slot />
        </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.wrapper {
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
</style>