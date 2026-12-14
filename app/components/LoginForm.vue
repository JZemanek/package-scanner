<template>

        <form class="login-form" @e.prevent="login">
            <div class="form-header">
                <img src="../assets/package-scanner-logo.svg" alt="Package Scanner App" w="100">
            </div>
            <input id="login-input" v-model="formData.username" type="text" placeholder="Login">

            <input id="password-input" v-model="formData.password" type="password" placeholder="Heslo">
            
            <button type="submit" class="submit-btn">Přihlásit se</button>
        </form>

</template>

<script setup lang="ts">
type LoginData = {
    username: string,
    password: string
};

const formData = ref<LoginData>({
    username: '',
    password: ''
});

const emits = defineEmits<{
    login: [LoginData]
}>();

const login = () => {
    emits('login', formData.value);
}

</script>

<style scoped>
.login-form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.5);
    padding: 1.8rem;
    border-radius: 10px;
    gap: 2rem;
    width: 400px;
    height: 450px;
}

.login-header {
    width: 100%;
}
.login-header img{
    width: 350px;
    height: fit-content;
}

input {
    padding: 0.6rem 0.8rem;
    border-radius: 50px;
    border: 1px solid var(--color-primary);
    background-color: transparent;
    outline: none;
    font-size: 1.1rem;
    width: 100%;
}

input:focus {
    box-shadow: 0 0 10px 0 var(--color-primary);
}











.submit-btn {
    position: relative;
    background-color: transparent;
    padding: 0.6rem 0.8rem;
    border: 1px solid var(--color-primary);
    border-radius: 10px;
    box-shadow: 0 0 5px 0 var(--color-primary);
    color: var(--color-primary);
    width: fit-content;
    cursor: pointer;
    font-size: 1.2rem;
    display: inline-flex;
    line-height: 1.5rem;
    transition: color 0.3s ease;
}

.submit-btn:hover {
    color: #FFFFFF;
}

.submit-btn::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-primary);
    border-radius: 10px;
    transform-origin: left bottom;
    transform: scaleX(0);
    transition: transform 0.3s ease;
    z-index: -1;
}

.submit-btn:hover::after {
    transform: scaleX(1);
}
</style>