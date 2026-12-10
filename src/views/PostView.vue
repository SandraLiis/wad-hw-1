<template>
    <main>
        <h1>A post</h1>
        <p>Post ID: {{ $route.params.id }}</p>
    </main>
</template>

<script>
export default {
    name: 'PostView'
}
</script>