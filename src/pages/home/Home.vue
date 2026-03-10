<script setup lang="ts">
const homeEnvelope = new URL('../../assets/images/RECURSOS PORTFOLIO/CASICA.jpg', import.meta.url).href
</script>

<template>
  <main class="min-h-screen bg-black flex items-center justify-center p-0 overflow-hidden select-none">
    
    <router-link to="/proyectos" class="relative block w-screen h-screen group transition-all duration-1000 ease-in-out cursor-pointer">
      
      <div class="relative w-full h-full transition-transform duration-700 group-hover:scale-[1.01]">
        <img 
          :src="homeEnvelope" 
          alt="Virtual Portfolio Invitation" 
          class="w-full h-full object-contain shadow-[0_0_80px_rgba(255,255,255,0.05)] grayscale-[10%] group-hover:grayscale-0 transition-all duration-700"
        />
        
        <div class="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
      </div>

      <div class="absolute -bottom-10 left-0 w-full text-center opacity-0 group-hover:opacity-40 transition-opacity duration-500">
        <p class="font-helvetica text-[8px] uppercase tracking-[0.8em] text-white">
          Entra y descubre más
        </p>
      </div>

    </router-link>

  </main>
</template>

<style scoped>
.font-helvetica {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

img {
  -webkit-user-drag: none;
  pointer-events: none;
}
</style>
