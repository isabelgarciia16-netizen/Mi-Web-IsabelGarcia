<script setup lang="ts">
import { RouterLink } from "vue-router"
</script>

<template>

<header class="flex justify-between items-center p-6 border-b">

<RouterLink to="/" class="text-xl font-bold">
Isabel García
</RouterLink>

<nav class="flex gap-6">

<RouterLink to="/">Inicio</RouterLink>

<RouterLink to="/proyectos">Proyectos</RouterLink>

<RouterLink to="/sobre-mi">Sobre mí</RouterLink>

<RouterLink to="/contacto">Contacto</RouterLink>

</nav>

</header>

</template>
