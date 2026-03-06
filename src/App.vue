<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router"
</script>

<template>

<header class="flex justify-between items-center p-6 border-b">

<h1 class="text-xl font-bold">
Isabel García
</h1>

<nav class="flex gap-6">

<RouterLink to="/">Home</RouterLink>

<RouterLink to="/proyectos">Proyectos</RouterLink>

<RouterLink to="/sobre-mi">Sobre mí</RouterLink>

<RouterLink to="/contacto">Contacto</RouterLink>

</nav>

</header>

<main class="p-10">

<RouterView />

</main>

</template>
