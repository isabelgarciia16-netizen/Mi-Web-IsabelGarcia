<script setup lang="ts">
import { computed } from "vue"
import { RouterLink, RouterView, useRoute } from "vue-router"

const route = useRoute()
const isHomeRoute = computed(() => route.name === "home")
const isSobreMiRoute = computed(() => route.name === "sobreMi")
</script>

<template>
  <header
    :class="[
      'flex justify-between items-center p-6',
      (isHomeRoute || isSobreMiRoute)
        ? 'fixed top-0 left-0 w-full z-50 text-white border-b border-white/20'
        : 'border-b'
    ]"
  >
    <h1 class="text-xl font-bold">Isabel García</h1>

    <nav class="flex gap-6">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/proyectos">Proyectos</RouterLink>
      <RouterLink to="/sobre-mi">Sobre mí</RouterLink>
      <RouterLink to="/contacto">Contacto</RouterLink>
    </nav>
  </header>

  <main :class="(isHomeRoute || isSobreMiRoute) ? 'p-0' : 'p-10'">
    <RouterView />
  </main>
</template>
