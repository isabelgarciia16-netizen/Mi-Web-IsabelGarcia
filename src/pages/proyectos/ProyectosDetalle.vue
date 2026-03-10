<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { infoObras } from './Data'; // Importación relativa corregida
import { computed } from 'vue';
import { Button } from '@/components/ui/button/index'; // Ruta según tu captura
import { ArrowLeft } from 'lucide-vue-next';

const route = useRoute();
const router = useRouter();

// Buscamos la obra por el ID que viene en la URL
const obra = computed(() => {
  const id = route.params.id as string;
  return infoObras[id];
});
</script>

<template>
  <div v-if="obra" class="min-h-screen bg-white p-10 md:p-20 font-helvetica">
    <Button variant="outline" @click="router.back()" class="mb-10 uppercase text-[10px] tracking-widest">
      <ArrowLeft class="mr-2 h-4 w-4" /> Volver
    </Button>

    <div class="flex flex-col lg:flex-row gap-16">
      <div class="lg:w-1/2">
        <img 
          :src="`/src/assets/images/ARTE/${obra.categoria.toUpperCase()}/${obra.id}.jpg`" 
          class="w-full shadow-2xl object-cover" 
          @error="(e: any) => e.target.src = 'https://via.placeholder.com/800x1000?text=Imagen+No+Encontrada'"
        />
      </div>

      <div class="lg:w-1/2 space-y-6">
        <h1 class="text-6xl font-black uppercase leading-none">{{ obra.nomen }}</h1>
        <p class="text-gray-400 uppercase text-[10px] tracking-[0.2em]">{{ obra.tecnica }}</p>
        <hr class="border-black/10" />
        <p class="text-xl leading-relaxed text-black/80 font-light">
          {{ obra.descriptione }}
        </p>
      </div>
    </div>
  </div>
  <div v-else class="p-20 text-center uppercase tracking-widest">
    Obra no encontrada en Data.ts
  </div>
</template>