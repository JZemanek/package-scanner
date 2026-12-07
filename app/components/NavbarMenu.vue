<template>
    <nav class="navbar">
        <div class="overlay" />
        <ul class="navbar-menu">
            <li class="navbar-item">
                <router-link class="navbar-link" to="">Domů</router-link>
            </li>
            <li class="navbar-item">
                <router-link class="navbar-link" to="orders">Objednávky</router-link>
            </li>
            <li class="navbar-item">
                <router-link class="navbar-link" to="scanner">Skenování</router-link>
            </li>
        </ul>
    </nav>
</template>

<script setup lang="ts">

</script>

<style scoped>
@media screen and (min-width: 768px) {
    .navbar {
        display: flex;
        flex-direction: row;
        justify-content: flex-start;
        align-items: center;
        width: 100vw;
        height: 60px;
        box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.5);
    }

    .navbar-menu {
        list-style: none;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        width: fit-content;
        gap: 1rem;
        margin-left: 1.6rem;
    }

    .navbar-item {
        background-color: transparent;
        display: inline-flex;
        justify-content: center;
        align-items: center;
    }

    .navbar-link {
        position: relative;
        padding: 0.4rem;
        text-align: center;
        margin: 0 auto;
        text-decoration: none;
        color: var(--text-primary);
        width: 100%;
        height: 100%;
    }

    .navbar-link::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 3px;
        background-color: var(--color-primary);
        transform-origin: center;
        transform: scaleX(0);
        transition: transform 0.3s ease;
    }

    .navbar-link:hover::after {
        transform: scaleX(1);
    }
}
</style>