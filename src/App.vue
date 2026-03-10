<script setup lang="ts">
import { computed } from "vue"
import { RouterLink, RouterView, useRoute } from "vue-router"
// Importamos el icono de Instagram desde Lucide
import { Instagram } from 'lucide-vue-next'

const route = useRoute()
const isHomeRoute = computed(() => route.name === "home")
const isSobreMiRoute = computed(() => route.name === "sobreMi")
</script>

<template>
  <header
    :class="[
      'flex justify-between items-center p-6 transition-colors duration-500',
      (isHomeRoute || isSobreMiRoute)
        ? 'fixed top-0 left-0 w-full z-50 text-white border-b border-white/10 backdrop-blur-sm'
        : 'border-b bg-white text-black'
    ]"
  >
    <RouterLink to="/" class="text-xl font-bold font-helvetica uppercase tracking-tighter hover:opacity-50">
      Isabel García
    </RouterLink>

    <nav class="flex gap-6 font-helvetica text-[10px] uppercase tracking-widest font-bold">
      <RouterLink to="/" class="hover:opacity-50">Inicio</RouterLink>
      <RouterLink to="/proyectos" class="hover:opacity-50">Proyectos</RouterLink>
      <RouterLink to="/sobre-mi" class="hover:opacity-50">Sobre mí</RouterLink>
      <RouterLink to="/contacto" class="hover:opacity-50">Contacto</RouterLink>
    </nav>
  </header>

  <main :class="(isHomeRoute || isSobreMiRoute) ? 'p-0' : 'p-10 pb-24'">
    <RouterView />
  </main>

  <footer class="fixed bottom-0 left-0 w-full bg-[#ccff00] text-black py-2 px-6 z-[999] border-t border-black/10">
    <div class="flex justify-between items-center font-helvetica uppercase text-[10px] md:text-xs font-black tracking-[0.15em]">
      
      <a 
        href="https://instagram.com/flakka999_" 
        target="_blank" 
        class="flex items-center gap-2 hover:opacity-60 transition-opacity"
      >
        <Instagram :size="14" stroke-width="3" />
        <span>@flakka999_</span>
      </a>

      <div class="italic">
        DISEÑADORA GRÁFICA
      </div>
      
    </div>
  </footer>
</template>

<style>

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400;1,900&display=swap');

.font-serif {
  font-family: 'Playfair Display', serif;
}

.font-helvetica {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

html, body {
  margin: 0;
  padding: 0;
}

::selection {
  background-color: #ccff00;
  color: black;
}

.pb-24 {
  padding-bottom: 6rem;
}
</style>
