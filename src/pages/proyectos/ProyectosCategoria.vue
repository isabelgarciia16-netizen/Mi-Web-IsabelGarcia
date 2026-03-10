<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { infoObras } from './Data' // Importamos tus textos

const route = useRoute()
const selectedObra = ref<string | null>(null) // Para el "Modo Ficha"

// 1. CARGA DE IMÁGENES (Lo que ya tenías)
const allArteModules = import.meta.glob('../../assets/images/ARTE/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const allArteImages = Object.entries(allArteModules).map(([path, src]) => ({ path, src }))

const currentCatId = computed(() => String(route.params.categoria))

// 2. FILTRADO (Estructura Simpsons)
const visibleImages = computed(() => {
  const id = currentCatId.value.toUpperCase()
  return allArteImages.filter(img => {
    if (id === 'VISTA-GENERAL') return !img.path.toUpperCase().includes('/FOTOGRAFI')
    return img.path.toUpperCase().includes(`/${id}/`)
  })
})

// 3. LÓGICA DE LA "FICHA" (Como Character.vue)
const obraDetalle = computed(() => {
  if (!selectedObra.value) return null
  // Sacamos el nombre del archivo de la ruta para buscarlo en Data.ts
  const fileName = selectedObra.value.split('/').pop()?.split('.')[0] || ''
  return infoObras[fileName]
})
</script>

<template>
  <div class="p-10 md:p-20 font-helvetica bg-white min-h-screen">
    
    <div v-if="!selectedObra">
      <div class="flex justify-between items-end mb-12">
        <h2 class="text-6xl font-black uppercase tracking-tighter">{{ currentCatId }}</h2>
        <router-link to="/proyectos" class="border border-black px-4 py-2 text-[10px] uppercase font-bold">Volver</router-link>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div 
          v-for="img in visibleImages" 
          :key="img.path"
          @click="selectedObra = img.src"
          class="cursor-pointer overflow-hidden bg-gray-100 aspect-[4/5]"
        >
          <img :src="img.src" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
      </div>
    </div>

    <div v-else class="max-w-7xl mx-auto py-10">
      <button @click="selectedObra = null" class="mb-10 uppercase text-[10px] font-bold tracking-widest border-b border-black">← Cerrar Detalle</button>
      
      <div class="flex flex-col lg:flex-row gap-16">
        <div class="lg:w-2/3">
          <img :src="selectedObra" class="w-full h-auto shadow-2xl" />
        </div>

        <div class="lg:w-1/3">
          <h3 class="text-4xl font-black uppercase mb-4">
            {{ obraDetalle?.titulo || 'Obra sin título' }}
          </h3>
          <p class="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-8">
            {{ obraDetalle?.tecnica || currentCatId }}
          </p>
          <p class="text-xl leading-relaxed mb-8 text-gray-800">
            {{ obraDetalle?.descriptione || 'Descripción en proceso de redacción para esta pieza de la colección.' }}
          </p>
          
          <div class="border-l-4 border-black pl-6 py-2 italic text-gray-400">
            Pieza única de la serie {{ currentCatId }}.
          </div>
        </div>
      </div>
    </div>

  </div>
</template>