<template>
  <section class="w-full bg-white px-6 md:px-12 lg:px-20 py-20">
    <div class="w-full max-w-7xl mx-auto">
      <div class="flex items-center justify-between gap-4">
        <h1 class="font-helvetica uppercase text-3xl md:text-5xl text-black tracking-tight text-left">
          {{ currentCategory.label }}
        </h1>
        <RouterLink
          to="/proyectos"
          class="shrink-0 px-4 py-2 text-sm md:text-base border border-black text-black hover:bg-black hover:text-white transition-colors"
        >
          Volver
        </RouterLink>
      </div>

      <div class="mt-6 flex flex-wrap gap-2 md:gap-3">
        <RouterLink
          v-for="category in galleryCategories"
          :key="category.id"
          :to="category.path"
          class="px-4 py-2 text-sm md:text-base border transition-colors"
          :class="currentCategory.id === category.id
            ? 'bg-black text-white border-black'
            : 'border-black/20 text-black hover:border-black'"
        >
          {{ category.label }}
        </RouterLink>
      </div>

      <div v-if="currentCategory.id === 'revistas'" class="mt-10 grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div>
          <h3 class="font-helvetica uppercase text-xs tracking-[0.2em] text-black/60 mb-4">La Vivienda</h3>
          <Revista3D :pages="viviendaImages" />
        </div>

        <div>
          <h3 class="font-helvetica uppercase text-xs tracking-[0.2em] text-black/60 mb-4">El pensamiento tipográfico moderno</h3>
          <Revista3D :pages="mockupImages" />
        </div>
      </div>

      <div v-if="currentCategory.id === '3d'" class="mt-10">
        <div
          v-if="first3DModel"
          class="w-full h-[58vh] min-h-[360px] border border-black/10 bg-[#f5f5f5] overflow-hidden"
        >
          <component
            :is="'model-viewer'"
            :src="first3DModel"
            camera-controls
            auto-rotate
            ar
            shadow-intensity="1"
            exposure="1"
            style="width:100%;height:100%;"
          />
        </div>

        <p v-else class="font-helvetica text-sm text-black/70 border border-black/10 p-4">
          No hay modelo 3D aún. Sube un archivo `.glb` o `.gltf` en `src/assets/images/ARTE/3D` o `src/assets/models`.
        </p>
      </div>

      <div class="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <article
          v-for="(img, index) in visibleGalleryImages"
          :key="`${currentCategory.id}-${index}-${img}`"
          class="relative aspect-[4/5] bg-[#f4f4f4] overflow-hidden"
        >
          <button type="button" class="w-full h-full" @click="openImage(img)">
            <img :src="img" class="w-full h-full object-cover" />
          </button>
        </article>
      </div>
    </div>
  </section>

  <div
    v-if="selectedImage"
    class="fixed inset-0 z-[9999] bg-black/45 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
    @click.self="closeImage"
  >
    <button
      type="button"
      class="absolute top-4 right-4 md:top-8 md:right-8 w-10 h-10 rounded-full bg-white text-black text-xl leading-none hover:opacity-80 transition-opacity"
      @click="closeImage"
      aria-label="Cerrar imagen"
    >
      ×
    </button>

    <img
      :src="selectedImage"
      class="max-w-[95vw] max-h-[88vh] object-contain shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
      @click.stop
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import Revista3D from '@/components/layout/Revista3D.vue'
import '@google/model-viewer'

const route = useRoute()

const defaultCategory = { id: 'vista-general', label: 'Vista General', path: '/proyectos/vista-general' }

const galleryCategories = [
  defaultCategory,
  { id: 'carteleria', label: 'Carteleria', path: '/proyectos/carteleria' },
  { id: 'ilustracion', label: 'Ilustracion', path: '/proyectos/ilustracion' },
  { id: 'pintura', label: 'Pintura', path: '/proyectos/pintura' },
  { id: 'foto', label: 'Foto', path: '/proyectos/foto' },
  { id: '3d', label: '3D', path: '/proyectos/3d' },
  { id: 'revistas', label: 'Revistas', path: '/proyectos/revistas' },
]

const allArteModules = import.meta.glob('../../assets/images/ARTE/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const allArteImages = Object.entries(allArteModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({ path, src }))

const first3DModel = new URL('../../assets/images/ARTE/3D/3dweb.glb', import.meta.url).href

const currentCategory = computed(() => {
  const slug = String(route.params.categoria ?? 'vista-general')
  return galleryCategories.find((category) => category.id === slug) ?? defaultCategory
})

const visibleGalleryImages = computed(() => {
  const filtered = allArteImages.filter(({ path }) => {
    const upperPath = path.toUpperCase()

    if (currentCategory.value.id === 'vista-general') return !upperPath.includes('/FOTOGRAFI')
    if (currentCategory.value.id === 'carteleria') return upperPath.includes('/CARTELERIA/')
    if (currentCategory.value.id === 'ilustracion') return upperPath.includes('/ILUSTR')
    if (currentCategory.value.id === 'pintura') return upperPath.includes('/PINTURA/')
    if (currentCategory.value.id === 'foto') return upperPath.includes('/FOTO/')
    if (currentCategory.value.id === '3d') return upperPath.includes('/3D/')
    if (currentCategory.value.id === 'revistas') return upperPath.includes('/REVISTAS/')
    return false
  })

  return filtered.map(({ src }) => src)
})

const revistasImages = computed(() => {
  return allArteImages
    .filter(({ path }) => path.toUpperCase().includes('/REVISTAS/'))
    .map(({ path, src }) => ({ path, src }))
})

const viviendaImages = computed(() => {
  return revistasImages.value
    .filter(({ path }) => path.toUpperCase().includes('LA VIVIENDA PARA QUIEN LA USA'))
    .map(({ src }) => src)
})

const mockupImages = computed(() => {
  return revistasImages.value
    .filter(({ path }) => path.toUpperCase().includes('/REVISTAS/MOCKUP'))
    .sort((a, b) => {
      const getNumber = (input: string) => {
        const upper = input.toUpperCase()
        const match = upper.match(/MOCKUP(\d+)\./)
        if (match) return Number(match[1])
        return upper.includes('/MOCKUP.') ? 1 : Number.MAX_SAFE_INTEGER
      }
      return getNumber(a.path) - getNumber(b.path)
    })
    .map(({ src }) => src)
})

const selectedImage = ref<string | null>(null)

const openImage = (img: string) => {
  selectedImage.value = img
}

const closeImage = () => {
  selectedImage.value = null
}

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeImage()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
})
</script>
