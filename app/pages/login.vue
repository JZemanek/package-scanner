import { LoginForm } from '../../.nuxt/components';
<template>
    <div class="wrapper">
        <LoginForm @login="login" />
    </div>
</template>

<script setup lang="ts">
import { loginByUsernameApi } from '~/api/auth.api';

type LoginData = {
    username: string,
    password: string
};

definePageMeta({
    layout: 'login'
});


const login = async (data: LoginData) => {
await loginByUsernameApi(data);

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