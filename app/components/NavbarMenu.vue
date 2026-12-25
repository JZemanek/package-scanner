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
        <div class="eshop-switch-wrapper">
            <template class="eshop-swicht-col" v-for="eshop in eshops" :key="eshop.uuid">
                <input :id="`switch-${eshop.shortcut.toLowerCase()}`" type="radio" class="eshop-switch"
                    name="eshop-select" :selected="eshop.uuid === selectedEshop?.uuid"
                    @change="changeSelectedEshop(eshop)">
                <label :for="`switch-${eshop.shortcut.toLowerCase()}`" class="switch-label">{{ eshop.name }}</label>
            </template>
            <!--             <input id="switch-vk" type="radio" class="eshop-switch" name="eshop-select" checked
                @change="changeSelectedEshop(0)">
            <label for="switch-vk" class="switch-label">Včelí krámek</label>

            <input id="switch-fs" type="radio" class="eshop-switch" name="eshop-select"
                @change="changeSelectedEshop(1)">
            <label for="switch-fs" class="switch-label">Formy svíčky</label> -->
        </div>
    </nav>
</template>

<script setup lang="ts">
import type { EshopResponse } from '~~/shared/eshop.type';

const eshopStore = useEshopsStore();
const eshops = ref<EshopResponse[]>(eshopStore.getAllEshops());
const selectedEshop = ref<EshopResponse>(eshopStore.getEshopData());

const changeSelectedEshop = (data: EshopResponse) => {
    eshopStore.setEshopData(data);
    console.log(data.name)
}



console.log(eshops.value)
</script>

<style scoped>
@media screen and (min-width: 768px) {
    .navbar {
        position: relative;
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

    .eshop-switch-wrapper {
        position: absolute;
        top: 0;
        right: 2rem;
        height: 60px;
        width: fit-content;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .eshop-switch {
        position: absolute;
        top: 0;
        left: 0;
        width: 0;
        height: 0;
    }

    .eshop-switch+.switch-label {
        padding: 0.4rem 0.6rem;
        border-radius: 10px;
        display: inline-flex;
        justify-content: center;
        align-items: center;
        transition: background-color 0.3s ease, box-shadow 0.3s ease, color 0.3s ease;
        cursor: pointer;
    }

    .eshop-switch#switch-vk+.switch-label {
        border: 1px solid rgba(255, 194, 11, 0.2);
        background-color: rgba(255, 194, 11, 0.2);
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
    }

    .eshop-switch#switch-fs+.switch-label {
        border: 1px solid rgba(99, 17, 14, 0.2);
        background-color: rgba(99, 17, 14, 0.4);
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
    }

    .eshop-switch#switch-vk:checked+.switch-label {
        background-color: var(--color-primary-vk);
    }

    .eshop-switch#switch-fs:checked+.switch-label {
        background-color: var(--color-primary-fs);
        color: #FFFFFF;
    }

}
</style>