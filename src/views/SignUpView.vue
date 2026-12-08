<template>
  <main class="login-main">
    <div class="login-box">
      <h1>Sign Up</h1>
      <form class="login-form" @submit.prevent="handleSignup">
        <label for="email">Email</label>
        <input type="email" id="email" class="login-input" v-model="email" required />

        <label for="password">Password</label>
        <input type="password" id="password" class="login-input" v-model="password" required />

        <button type="submit" class="login-button">Signup</button>
      </form>
    </div>
  </main>
</template>

<script>
export default {
    name: 'SignUpView',
    data() {
        return {
            email: '',
            password: '',
            errorMsg: ''
        };
    },
    methods: {
        async handleSignup() {
            this.errorMsg = '';
            try {
                const res = await fetch('http://localhost:3003/signup', {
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
                    this.errorMsg = data.error || 'Signup failed';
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