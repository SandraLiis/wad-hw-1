<template>
  <main class="login-main">
    <div class="login-box">
      <h1>Login</h1>
      <form class="login-form" @submit.prevent="handleLogin">
        <label for="email">Email</label>
        <input type="email" id="email" class="login-input" v-model="email" required />

        <label for="password">Password</label>
        <input type="password" id="password" class="login-input" v-model="password" required />

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

        <button type="submit" class="login-button">Login</button>
        <button type="button" class="signup-button" @click="goToSignup">Signup</button>
      </form>
    </div>
  </main>
</template>

<script>
export default {
    name: 'LoginView',
    data() {
        return {
            email: '',
            password: '',
            errorMsg: ''
        };
    },
    methods: {
        goToSignup() {
            this.$router.push('/signup');
        },
        async handleLogin() {
            this.errorMsg = '';
            try {
                const res = await fetch('http://localhost:3003/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    credentials: 'include',
                    body: JSON.stringify({
                        email: this.email,
                        password: this.password
                    })
                });

                const data = await res.json();
                if (!res.ok) {
                    this.errorMsg = data.error || 'Login failed';
                    return;
                }

                localStorage.setItem('token', data.token);
                this.$router.push('/');
            } catch (err) {
                this.errorMsg = 'Cannot reach server';
            }
        }
    }
};
</script>