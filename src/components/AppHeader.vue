<template>
    <header class="header">
        <router-link to="/">Home</router-link>
        <span>|</span>
        <router-link to="/contact">Contacts</router-link>
    </header>
</template>

<script>
export default {
    name: 'AppHeader'
}
</script>

<!-- <template>
    <header class="header">
        <router-link v-if="!isLoggedIn" to="/signup">Signup</router-link>

        <router-link class="logo-link" to="/">ComMITS</router-link>

        <div class="nav-right">
            <router-link v-if="!isLoggedIn" to="/login" aria-label="Login">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-circle profile-icon" viewBox="0 0 16 16">
                    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
                    <path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/>
                </svg>
            </router-link>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-circle profile-icon" viewBox="0 0 16 16">
                <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
                <path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/>
            </svg>
        </div>
    </header>
</template> -->

<!-- <script>
export default {
    name: 'AppHeader',
    computed: {
        isLoggedIn() {
            return Boolean(localStorage.getItem('token'));
        }
    }
}
</script> -->