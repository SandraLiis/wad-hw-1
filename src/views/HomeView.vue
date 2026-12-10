<template>
  <main class="main-container">
    <div class="logout-container">
        <button class="home-view-b" @click="logout">Logout</button>
    </div>

    <Posts />
    <!-- <button class="resetLikesButton" v-on:click="resetLikes">Reset likes</button> -->
    <div class="home-post-actions">
        <button class="home-view-b" @click="$router.push('/addpost')">Add post</button>
        <button class="home-view-b" @click="deleteAllPosts">Delete all</button>
    </div>
  </main>
</template>

<script>
import Posts from '@/components/Posts.vue'

export default {
  name: 'HomeView',
  components: {
    Posts
  },

  

  methods: {
    // hw4
    logout() {
      localStorage.removeItem('token');
      this.$store.commit('setPosts', []); // posts are removed
      this.$router.push('/login');
    },

    deleteAllPosts() {
      this.$store.dispatch('deleteAllPosts');
    },

    // resetLikes: function() {
    //   this.$store.dispatch("resetLikesAct")
    // }
  }
  
}
</script>

<style scoped>
  .resetLikesButton{
    padding-bottom: 0.4em;
    padding-top: 0.4em;
    padding-left: 1.5em;
    padding-right: 1.5em;
    font-size: large;
    border-radius:1cm
  }

  .resetLikesButton:hover {
    background-color: #90e1fb;
    /* padding: 0.8rem 2%; */
    border-top: 2px solid #ffffff;
    border-left: 2px solid #ffffff;
    border-right: 2px solid #808080;
    border-bottom: 2px solid #808080;
  }

  /* hw4 */

  .logout-container {
    display: flex;
    justify-content: center;
    margin-bottom: 15px;
}

.home-post-actions {
    display: flex;
    justify-content: space-between;
    margin-top: 15px;
    width: 50%;
    max-width: 450px;
}

.home-view-b {
    background-color: #91b5e5;
    color: black;
    border: none;
    border-radius: 20px;
    padding: 5px 20px;
    min-width: 100px;
    cursor: pointer;
}

.home-view-b:hover {
    background-color: #739ed8;
}


</style>