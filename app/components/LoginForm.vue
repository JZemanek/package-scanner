<template>
    <div class="login-wrapper">
        <form @submit.prevent="login">
            <div class="form-header">
                <img src="../assets/package-scanner-logo.svg" alt="Package Scanner App" w="100">
            </div>
            <input id="login-input" v-model="formData.username" type="text" placeholder="Login" autocomplete="username"
                required>

            <input id="password-input" v-model="formData.password" type="password" placeholder="Heslo"
                autocomplete="current-password" required>
            <button type="submit" class="submit-btn">Přihlásit se</button>
        </form>

        <form class="scan-login-form" @submit.prevent="scanLogin">
            <label for="scan-login">Přihlášení pomocí skeneru</label>
            <input id="scan-login" v-model="loginCode" placeholder="Kód pro přihlášení" autofocus autocomplete="off"
                class="scan-login" type="text" @input="scanLogin">
        </form>
    </div>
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

const loginCode = ref<string>('');
const barcodeRegex = /^[A-F0-9]{32}$/;

const emits = defineEmits<{
    login: [LoginData],
    scanLogin: [string]
}>();

const login = () => {
    emits('login', formData.value);
}

const scanLogin = () => {
    const code = loginCode.value.trim().toUpperCase();

    if (!barcodeRegex.test(code)) {
        return;
    }

    loginCode.value = '';
    emits('scanLogin', code);
};

</script>

<style scoped>
.login-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.5);
    padding: 1.8rem;
    border-radius: 10px;
    gap: 2rem;
    width: 400px;
    height: 100%;
}

.login-wrapper form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    gap: 1rem;
}

.login-wrapper form .login-header {
    width: 100%;
}

.login-wrapper form img {
    width: 350px;
    height: fit-content;
}

.login-wrapper .scan-login-form {
    margin-top: 1rem;
    gap: 0;
    padding: 0;
}

label {
    margin-bottom: 0.4rem;
    width: 100%;
    text-align: center;
    font-size: 1.1rem;
    font-weight: 500;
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

input.scan-login {
    margin-top: 0;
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