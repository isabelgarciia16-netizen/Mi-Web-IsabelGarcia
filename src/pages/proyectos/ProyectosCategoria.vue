<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { infoObras } from './Data' // Importamos tus textos
import Revista3D from '@/components/layout/Revista3D.vue'

const route = useRoute()
const selectedObra = ref<{ path: string; src: string } | null>(null) // Para el "Modo Ficha"
const activeIndex = ref(0)

// 1. CARGA DE IMÁGENES (Lo que ya tenías)
const allArteModules = import.meta.glob('../../assets/images/ARTE/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const allArteImages = Object.entries(allArteModules).map(([path, src]) => ({ path, src }))
const model3d = new URL('../../assets/images/ARTE/3D/3dweb.glb', import.meta.url).href
const revistaPages = computed(() =>
  allArteImages
    .filter(img => img.path.toUpperCase().normalize('NFC').includes('/REVISTAS/MOCKUP'))
    .sort((a, b) => a.path.localeCompare(b.path))
    .map(img => img.src)
)
const viviendaPages = computed(() =>
  allArteImages
    .filter(img => img.path.toUpperCase().normalize('NFC').includes('LA VIVIENDA PARA QUIEN LA USA'))
    .sort((a, b) => a.path.localeCompare(b.path))
    .map(img => img.src)
)

const currentCatId = computed(() => String(route.params.categoria))
const currentCatUpper = computed(() => currentCatId.value.toUpperCase())

// 2. FILTRADO (Estructura Simpsons)
const visibleImages = computed((): { path: string; src: string }[] => {
  const pushIf = (arr: { path: string; src: string }[], item?: { path: string; src: string }) => {
    if (item) arr.push(item)
  }
  const id = currentCatId.value.toUpperCase()
  const folderMap: Record<string, string> = {
    ILUSTRACION: 'ILUSTRACIÓN',
    FOTOGRAFIA: 'FOTOGRAFÍA',
  }
  const idNormalized = (folderMap[id] ?? id).normalize('NFC')
  const images = allArteImages.filter(img => {
    if (id === 'VISTA-GENERAL') return !img.path.toUpperCase().includes('/FOTOGRAFI')
    return img.path.toUpperCase().normalize('NFC').includes(`/${idNormalized}/`)
  })

  if (id === 'CARTELERIA') {
    const carteles = images.filter(img => img.path.toUpperCase().includes('CARTEL_TIPOGRAFIA_RGB-'))
    const lujuria = images.filter(img => img.path.toUpperCase().includes('PROPUESTAS LUJURIA'))
    const mesa = images.filter(img => img.path.toUpperCase().includes('MESA DE TRABAJO '))
    const others = images.filter(img =>
      !img.path.toUpperCase().includes('CARTEL_TIPOGRAFIA_RGB-') &&
      !img.path.toUpperCase().includes('PROPUESTAS LUJURIA') &&
      !img.path.toUpperCase().includes('MESA DE TRABAJO ')
    )
    const deduped: { path: string; src: string }[] = []
    pushIf(deduped, carteles[0])
    pushIf(deduped, lujuria[0])
    pushIf(deduped, mesa[0])
    return [...deduped, ...others]
  }

  if (idNormalized === 'ILUSTRACIÓN') {
    const mesa = images.filter(img => img.path.toUpperCase().includes('MESA DE TRABAJO '))
    const mesaPreferida = mesa.find(img => img.path.toUpperCase().includes('MESA DE TRABAJO 3-100'))
    if (mesa.length > 0) {
      const others = images.filter(img => !img.path.toUpperCase().includes('MESA DE TRABAJO '))
      const first = mesaPreferida ?? mesa[0]
      if (!first) return others
      return [first, ...others]
    }
  }

  if (idNormalized === 'PINTURA') {
    const preferida = allArteImages.find(img =>
      img.path.toUpperCase().normalize('NFC').includes('DISEÑO SIN TÍTULO-2.PNG')
    )
    const fallback = images.find(img => img.path.toUpperCase().includes('IMG_8901'))
    const cover = preferida ?? fallback
    if (cover) return [cover]
  }

  if (idNormalized === 'FOTO') {
    const fresa = images.filter(img => img.path.toUpperCase().includes('FRESAS PNG'))
    const resto = images.filter(img =>
      !img.path.toUpperCase().includes('FRESAS PNG') &&
      !img.path.toUpperCase().includes('FRESA 2') &&
      !img.path.toUpperCase().includes('WHATSAPP IMAGE')
    )
    const deduped: { path: string; src: string }[] = []
    pushIf(deduped, fresa[0])
    pushIf(deduped, resto[0])
    return [...deduped]
  }

  if (idNormalized === '3D') {
    const preferida = images.find(img => img.path.toUpperCase().includes('LETRAS 3D-01'))
    if (preferida) return [preferida]
  }

  return images
})

const getFileNameFromPath = (path: string) => path.split('/').pop() || ''

const getInitialIndexFromImage = (img: { path: string; src: string }) => {
  const fileName = getFileNameFromPath(img.path).normalize('NFC')
  const folder = (img.path.split('/').slice(-2, -1)[0] || '').toUpperCase().normalize('NFC')
  const entry = Object.values(infoObras).find(obra => {
    if (obra.categoria.toUpperCase().normalize('NFC') !== folder) return false
    const fileMatch = obra.file?.normalize('NFC') === fileName
    const filesMatch = obra.files?.some(f => f.normalize('NFC') === fileName)
    return fileMatch || filesMatch
  })
  const index = entry?.files?.findIndex(f => f.normalize('NFC') === fileName) ?? -1
  return index >= 0 ? index : 0
}

const selectImage = (img: { path: string; src: string }) => {
  activeIndex.value = getInitialIndexFromImage(img)
  selectedObra.value = img
}

// 3. LÓGICA DE LA "FICHA" (Como Character.vue)
const obraDetalle = computed(() => {
  if (!selectedObra.value) return null
  // Sacamos el nombre del archivo desde la ruta original (no el src compilado)
  const fileName = getFileNameFromPath(selectedObra.value.path)
  const baseName = fileName.replace(/\.[^/.]+$/, '')
  const key = baseName.normalize('NFC')
  const folder = (selectedObra.value.path.split('/').slice(-2, -1)[0] || '').toUpperCase().normalize('NFC')
  const compositeKey = `${folder}__${key}`
  const entry = infoObras[compositeKey] ?? infoObras[key] ?? infoObras[baseName]
  if (key === 'DISEÑO SIN TÍTULO-2') return infoObras['IMG_8901'] ?? entry
  if (entry && entry.categoria.toUpperCase().normalize('NFC') === folder) return entry
  const byFiles = Object.values(infoObras).find(obra => {
    if (obra.categoria.toUpperCase().normalize('NFC') !== folder) return false
    const target = fileName.normalize('NFC')
    const fileMatch = obra.file?.normalize('NFC') === target
    const filesMatch = obra.files?.some(f => f.normalize('NFC') === target)
    return fileMatch || filesMatch
  })
  if (byFiles) return byFiles
  return Object.values(infoObras).find(
    obra => obra.id.normalize('NFC') === key && obra.categoria.toUpperCase().normalize('NFC') === folder
  ) || null
})

  const detailImageSrc = computed(() => {
    if (!selectedObra.value) return ''
    if (!obraDetalle.value) return selectedObra.value.src
  const selectedFile = getFileNameFromPath(selectedObra.value.path).normalize('NFC')
  const inFiles = obraDetalle.value.files?.some(f => f.normalize('NFC') === selectedFile)
  if (!inFiles) return selectedObra.value.src
  const fileName = obraDetalle.value.files?.[activeIndex.value] ?? obraDetalle.value.file
  if (!fileName) return selectedObra.value.src
    const folder = obraDetalle.value.categoria.toUpperCase()
    const match = allArteImages.find(img =>
      img.path.toUpperCase().normalize('NFC').includes(`/${folder}/`) &&
      img.path.toUpperCase().normalize('NFC').endsWith(`/${fileName.toUpperCase().normalize('NFC')}`)
    )
    return match?.src ?? selectedObra.value.src
  })
</script>

<template>
  <div class="p-10 md:p-20 font-helvetica bg-white min-h-screen">
    
    <div v-if="!selectedObra">
      <div class="flex justify-between items-end mb-12">
        <h2 class="text-6xl font-black uppercase tracking-tighter">{{ currentCatId }}</h2>
        <router-link to="/proyectos" class="border border-black px-4 py-2 text-[10px] uppercase font-bold">Volver</router-link>
      </div>

      <div v-if="currentCatUpper === 'REVISTAS'" class="mb-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div class="text-center">
          <h3 class="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Mockup Revista</h3>
          <Revista3D :pages="revistaPages" />
        </div>
        <div class="text-center">
          <h3 class="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">La Vivienda Para Quien La Usa</h3>
          <Revista3D :pages="viviendaPages" />
        </div>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        <div
          v-if="currentCatUpper === '3D'"
          class="overflow-hidden bg-gray-100 aspect-[4/5] flex items-center justify-center"
        >
          <model-viewer
            :src="model3d"
            camera-controls
            auto-rotate
            style="width: 100%; height: 100%; background: #f4f4f4;"
          ></model-viewer>
        </div>
        <div 
          v-for="img in visibleImages" 
          :key="img.path"
          @click="selectImage(img)"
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
          <img :src="detailImageSrc" class="w-full h-auto shadow-2xl" />
          <div v-if="obraDetalle?.files?.length" class="mt-4 flex items-center gap-2">
            <button
              class="border border-black px-3 py-1 text-[10px] uppercase tracking-widest"
              @click="activeIndex = (activeIndex - 1 + obraDetalle.files.length) % obraDetalle.files.length"
            >
              Anterior
            </button>
            <button
              class="border border-black px-3 py-1 text-[10px] uppercase tracking-widest"
              @click="activeIndex = (activeIndex + 1) % obraDetalle.files.length"
            >
              Siguiente
            </button>
          </div>
        </div>

        <div class="lg:w-1/3">
          <h3 class="text-4xl font-black uppercase mb-4">
            {{ obraDetalle?.nomen || 'Obra sin título' }}
          </h3>
          <p class="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-8">
            {{ obraDetalle?.tecnica || currentCatId }}
          </p>
          <p class="text-xl leading-relaxed mb-8 text-gray-800">
            {{ obraDetalle?.descriptione || 'Descripción en proceso de redacción para esta pieza de la colección.' }}
          </p>
          
        </div>
      </div>
    </div>

  </div>
</template>
