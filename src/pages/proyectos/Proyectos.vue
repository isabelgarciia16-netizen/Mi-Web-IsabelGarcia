<template>
  <div class="w-full overflow-x-hidden bg-white m-0 p-0">
    
    <section 
      class="relative h-screen w-full flex items-start justify-start m-0 bg-white px-10 md:px-20 pt-16 md:pt-24 overflow-hidden"
    >
      <div class="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <img
          :src="desenfoque1"
          alt="Desenfoque 1"
          class="hero-blur-image w-[62vw] max-w-[720px] min-w-[240px] h-[52vh] md:h-[60vh] lg:h-[66vh] object-contain"
        />
      </div>
      <div class="relative z-10 w-full max-w-7xl">
        <h1 class="text-black text-[10vw] md:text-[9vw] font-helvetica font-light tracking-tight leading-[0.9] text-left">
          Mis <br> proyectos
        </h1>
      </div>
    </section>

    <section class="w-full bg-white border-t border-gray-100 px-6 md:px-12 lg:px-20 py-16 md:py-20">
      <div class="w-full max-w-7xl mx-auto">
        <h2 class="font-helvetica uppercase text-3xl md:text-5xl text-black tracking-tight text-left">
          Galería
        </h2>

        <div class="mt-6 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          <RouterLink
            v-for="category in galleryCategories"
            :key="category.id"
            :to="`/proyectos/${category.id}`" 
            class="group relative w-full min-h-[120px] md:min-h-[150px] lg:min-h-[180px] border overflow-hidden transition-transform duration-300 hover:scale-[1.015]"
            :class="category.id === 'vista-general' ? 'border-black' : 'border-black/20 hover:border-black'"
          >
            <img
              :src="getCategoryCover(category.id)"
              class="absolute inset-0 w-full h-full object-cover blur-sm scale-110 opacity-95 saturate-150 brightness-110 contrast-105"
            />
            <span class="absolute inset-0 bg-black/20"></span>
            <span class="relative z-10 h-full w-full flex items-center justify-center px-3 font-helvetica text-white uppercase tracking-wide text-sm md:text-base lg:text-lg text-center">
              {{ category.label }}
            </span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'

// CARGA DE IMÁGENES AUTOMÁTICA (Para no perder nada)
const allArteModules = import.meta.glob('../../assets/images/ARTE/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const allArteImages = Object.entries(allArteModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({ path, src }))

// TU FOTO ESPECÍFICA DEL DEGRADADO
const desenfoque1 = allArteImages.find(({ path }) =>
  path.toLowerCase().includes('dclassic 2025-06-08 101625.676.jpg')
)?.src ?? ''

const galleryCategories = [
  { id: 'vista-general', label: 'Vista General' },
  { id: 'carteleria', label: 'Carteleria' },
  { id: 'ilustracion', label: 'Ilustracion' },
  { id: 'pintura', label: 'Pintura' },
  { id: 'foto', label: 'Foto' },
  { id: '3d', label: '3D' },
  { id: 'revistas', label: 'Revistas' },
]

// RECUPERAMOS TUS PORTADAS ESPECÍFICAS
const getCategoryCover = (categoryId: string) => {
  const pathMap: Record<string, string> = {
    'revistas': '/REVISTAS/ARCHIVO 15.',
    'pintura': '/PINTURA/IMG_8901.',
    'carteleria': '/CARTELERIA/CARTEL_TIPOGRAFIA_RGB-01.',
    '3d': '/3D/LETRAS 3D-02.',
    'foto': 'DCLASSIC 2025-06-08 101625.315.'
  }
  
  const search = pathMap[categoryId]
  if (search) {
    return allArteImages.find(({ path }) => path.toUpperCase().includes(search.toUpperCase()))?.src ?? desenfoque1
  }
  return desenfoque1
}
</script>

<style scoped>
.font-helvetica { font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; }

.hero-blur-image {
  opacity: 0.76;
  filter: blur(5px);
  -webkit-mask-image: radial-gradient(circle at center, rgba(0,0,0,1) 56%, rgba(0,0,0,0) 100%);
  mask-image: radial-gradient(circle at center, rgba(0,0,0,1) 56%, rgba(0,0,0,0) 100%);
}
</style>
