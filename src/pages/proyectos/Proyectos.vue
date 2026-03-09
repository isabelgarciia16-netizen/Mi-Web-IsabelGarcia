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
          Galeria
        </h2>

        <div class="mt-6 grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
          <RouterLink
            v-for="category in galleryCategories"
            :key="category.id"
            :to="category.path"
            class="group relative w-full min-h-[120px] md:min-h-[150px] lg:min-h-[180px] border overflow-hidden transition-transform duration-300 hover:scale-[1.015]"
            :class="category.id === 'vista-general'
              ? 'border-black'
              : 'border-black/20 hover:border-black'"
          >
            <img
              :src="getCategoryCover(category.id)"
              class="absolute inset-0 w-full h-full object-cover blur-sm scale-110 opacity-95 saturate-150 brightness-110 contrast-105"
            />
            <span class="absolute inset-0 bg-black/20"></span>
            <span class="relative z-10 h-full w-full flex items-center justify-center px-3 font-helvetica text-white uppercase tracking-wide text-sm md:text-base lg:text-lg">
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

const allArteModules = import.meta.glob('../../assets/images/ARTE/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const allArteImages = Object.entries(allArteModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({ path, src }))

const desenfoque1 = allArteImages.find(({ path }) =>
  path.toLowerCase().includes('dclassic 2025-06-08 101625.676.jpg')
)?.src ?? ''

const galleryCategories = [
  { id: 'vista-general', label: 'Vista General', path: '/proyectos/vista-general' },
  { id: 'carteleria', label: 'Carteleria', path: '/proyectos/carteleria' },
  { id: 'ilustracion', label: 'Ilustracion', path: '/proyectos/ilustracion' },
  { id: 'pintura', label: 'Pintura', path: '/proyectos/pintura' },
  { id: 'foto', label: 'Foto', path: '/proyectos/foto' },
  { id: '3d', label: '3D', path: '/proyectos/3d' },
  { id: 'revistas', label: 'Revistas', path: '/proyectos/revistas' },
]

const pickRandom = <T>(items: T[]) => items[Math.floor(Math.random() * items.length)]

const getImagesByCategory = (categoryId: string) => {
  return allArteImages
    .filter(({ path }) => {
      const upperPath = path.toUpperCase()
      if (categoryId === 'vista-general') return !upperPath.includes('/FOTOGRAFI')
      if (categoryId === 'carteleria') return upperPath.includes('/CARTELERIA/')
      if (categoryId === 'ilustracion') return upperPath.includes('/ILUSTR')
      if (categoryId === 'pintura') return upperPath.includes('/PINTURA/')
      if (categoryId === 'foto') return upperPath.includes('/FOTO/')
      if (categoryId === '3d') return upperPath.includes('/3D/')
      if (categoryId === 'revistas') return upperPath.includes('/REVISTAS/')
      return false
    })
    .map(({ src }) => src)
}

const revistasArchivo15Cover = allArteImages.find(({ path }) =>
  path.toUpperCase().includes('/REVISTAS/ARCHIVO 15.')
)?.src ?? desenfoque1

const pintura8901Cover = allArteImages.find(({ path }) =>
  path.toUpperCase().includes('/PINTURA/IMG_8901.')
)?.src ?? desenfoque1

const ilustracionComicCover = allArteImages.find(({ path }) => {
  const upperPath = path.toUpperCase()
  return upperPath.includes('/ILUSTR') && upperPath.includes('COMIC COPIA.')
})?.src ?? desenfoque1

const carteleriaTipografiaCover = allArteImages.find(({ path }) =>
  path.toUpperCase().includes('/CARTELERIA/CARTEL_TIPOGRAFIA_RGB-01.')
)?.src ?? desenfoque1

const letras3d02Cover = allArteImages.find(({ path }) =>
  path.toUpperCase().includes('/3D/LETRAS 3D-02.')
)?.src ?? desenfoque1

const fotoDclassicCover = allArteImages.find(({ path }) =>
  path.toUpperCase().includes('/FOTOGRAFI') && path.toUpperCase().includes('DCLASSIC 2025-06-08 101625.315.')
)?.src ?? desenfoque1

const categoryCoverMap = new Map(
  galleryCategories.map((category) => [
    category.id,
    category.id === 'revistas'
      ? revistasArchivo15Cover
      : category.id === 'carteleria'
        ? carteleriaTipografiaCover
      : category.id === 'foto'
        ? fotoDclassicCover
      : category.id === '3d'
        ? letras3d02Cover
      : category.id === 'pintura'
        ? pintura8901Cover
        : category.id === 'ilustracion'
          ? ilustracionComicCover
        : pickRandom(getImagesByCategory(category.id)) ?? desenfoque1,
  ])
)

const getCategoryCover = (categoryId: string) => categoryCoverMap.get(categoryId) ?? desenfoque1

</script>

<style scoped>
/* Eliminar bordes blancos de App.vue */
:deep(main) {
  padding: 0 !important;
  max-width: 100% !important;
}

.font-helvetica {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

/* Para que el scroll manual sea muy suave */
html {
  scroll-behavior: smooth;
}

.hero-blur-image {
  opacity: 0.76;
  filter: blur(5px);
  transform: scale(1);
  -webkit-mask-image:
    radial-gradient(circle at center, rgba(0, 0, 0, 1) 56%, rgba(0, 0, 0, 0.62) 75%, rgba(0, 0, 0, 0.24) 88%, rgba(0, 0, 0, 0) 100%),
    linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 6%, rgba(0, 0, 0, 1) 16%, rgba(0, 0, 0, 1) 84%, rgba(0, 0, 0, 0.7) 94%, rgba(0, 0, 0, 0) 100%),
    linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.1) 12%, rgba(0, 0, 0, 1) 28%, rgba(0, 0, 0, 1) 72%, rgba(0, 0, 0, 0.1) 88%, rgba(0, 0, 0, 0) 100%);
  mask-image:
    radial-gradient(circle at center, rgba(0, 0, 0, 1) 56%, rgba(0, 0, 0, 0.62) 75%, rgba(0, 0, 0, 0.24) 88%, rgba(0, 0, 0, 0) 100%),
    linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 6%, rgba(0, 0, 0, 1) 16%, rgba(0, 0, 0, 1) 84%, rgba(0, 0, 0, 0.7) 94%, rgba(0, 0, 0, 0) 100%),
    linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.1) 12%, rgba(0, 0, 0, 1) 28%, rgba(0, 0, 0, 1) 72%, rgba(0, 0, 0, 0.1) 88%, rgba(0, 0, 0, 0) 100%);
  -webkit-mask-composite: source-in;
  mask-composite: intersect;
}
</style>
