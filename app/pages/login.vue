import { LoginForm } from '../../.nuxt/components';
<template>
    <div class="wrapper">
        <LoginForm @login="login" />
    </div>
</template>

<script setup lang="ts">
type LoginData = {
    username: string,
    password: string
};

definePageMeta({
    layout: 'login'
});


const login = (data: LoginData) => {
    
};
</script>

<style scoped>
.wrapper {
    width: 100vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}
</style>