<template>
  <main class="login-main">
    <div class="login-box">
      <h1>Sign Up</h1>
      <form class="login-form" @submit.prevent="handleSignup">
        <div class="form-row">
          <label for="email">Email</label>
          <input type="email" id="email" class="login-input" v-model="email" required />
        </div>
        <div class="form-row">
          <label for="password">Password</label>
          <input type="password" id="password" class="login-input" v-model="password" required />
        </div>

        <!-- Password validation messages -->
        <div v-if="showErrors && passwordErrors.length > 0">
          <p style="color: red;">
            The password is not valid:
          </p>
          <p
            v-for="error in passwordErrors"
            :key="error"
            style="color: red;"
          >
- {{ error }}
          </p>
        </div>

        <!-- Server / network error message -->
        <p v-if="errorMsg" style="color: red;">
          {{ errorMsg }}
        </p>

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
      showErrors: false,
      errorMsg: ''
    };
  },
  // Hide validation errors when the user changes the password
  watch: {
    password() {
      this.showErrors = false;
      this.errorMsg = '';
    }
  },
  computed: {
    passwordErrors() {
      const errors = [];
      // At least 8-15 characters
      if (this.password.length < 8 || this.password.length >= 15) {
        errors.push('Password must be 8–14 characters long');
      }
      // At least 1 uppercase characters
      if (!/[A-Z]/.test(this.password)) {
        errors.push('Password must contain at least one uppercase letter');
      }
      // At least 2 lowercase characters
      if ((this.password.match(/[a-z]/g) || []).length < 2) {
        errors.push('Password must contain at least two lowercase letters');
      }
      // At least 1 number
      if (!/[0-9]/.test(this.password)) {
        errors.push('Password must contain at least one number');
      }
      // Must start with an uppercase letter
      if (!/^[A-Z]/.test(this.password)) {
        errors.push('Password must start with an uppercase letter');
      }
      // Must contain underscore
      if (!/_/.test(this.password)) {
        errors.push('Password must contain an underscore (_)');
      }
      return errors;
    }
  },
  methods: {
    async handleSignup() {
      this.showErrors = true;
      this.errorMsg = '';

      if (this.passwordErrors.length > 0) {
        return;
      }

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