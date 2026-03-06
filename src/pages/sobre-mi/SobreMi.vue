<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

// Lógica de movimiento suavizado
const position = ref({ x: 0, y: 0 })
const isDragging = ref(false)
const mainPhotoSrc = new URL('../../assets/images/YO/DSC08573.JPG', import.meta.url).href
const detailPhotoSrc = new URL('../../assets/images/YO/59F3F5CA-E3A1-4306-8BF2-74B559224141.JPG', import.meta.url).href
let startMousePos = { x: 0, y: 0 }
let startElemPos = { x: 0, y: 0 }

const startDrag = (e: MouseEvent) => {
  isDragging.value = true
  startMousePos = { x: e.clientX, y: e.clientY }
  startElemPos = { x: position.value.x, y: position.value.y }
  
  window.addEventListener('mousemove', onDrag)
  window.addEventListener('mouseup', stopDrag)
}

const onDrag = (e: MouseEvent) => {
  if (!isDragging.value) return
  
  // Calculamos la nueva posición
  const dx = e.clientX - startMousePos.x
  const dy = e.clientY - startMousePos.y
  
  position.value = {
    x: startElemPos.x + dx,
    y: startElemPos.y + dy
  }
}

const stopDrag = () => {
  isDragging.value = false
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', stopDrag)
}

onUnmounted(() => {
  window.removeEventListener('mousemove', onDrag)
  window.removeEventListener('mouseup', stopDrag)
})
</script>

<template>
  <section class="min-h-screen bg-[#F3F3F3] text-[#1a1a1a] p-6 md:p-12 lg:p-20 font-serif overflow-hidden select-none">
    
    <div class="flex justify-between items-start mb-16 uppercase text-[10px] tracking-[0.2em] font-helvetica font-bold">
      <div>
        BY ISABEL GARCÍA<br />
        MARZO 06, 2026
      </div>
      <div class="italic text-gray-500 tracking-normal normal-case font-serif">(presentación)</div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
      
      <div class="md:col-span-5 relative">
        <div class="aspect-[3/4] overflow-hidden bg-gray-200 shadow-sm">
          <img 
            :src="mainPhotoSrc" 
            alt="Retrato" 
            class="w-full h-full object-cover pointer-events-none"
          />
        </div>
        
        <div 
          class="absolute -top-12 -right-12 w-32 h-40 md:w-60 md:h-[19.5rem] bg-[#F3F3F3] p-2 md:p-3 pb-5 md:pb-8 shadow-2xl z-20 cursor-grab active:cursor-grabbing touch-none"
          :style="{ 
            transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)' 
          }"
          @mousedown="startDrag"
        >
          <div class="w-full h-full overflow-hidden">
            <img 
              :src="detailPhotoSrc"
              alt="Detalle" 
              class="w-full h-full object-cover object-[center_22%] scale-110 pointer-events-none"
            />
          </div>
          <div class="absolute inset-0 bg-black/5 pointer-events-none"></div>
        </div>
      </div>

      <div class="md:col-span-7 flex flex-col h-full text-right">
        <div class="mb-10">
          <h1 class="text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter">
            Isabel García <br />
            <span class="font-helvetica font-black uppercase text-4xl md:text-6xl lg:text-7xl block mt-2">
              DISEÑADORA, <br /> PROGRAMADORA
            </span>
          </h1>
        </div>

        <div class="mt-auto ml-auto max-w-lg">
          <p class="text-xl md:text-2xl leading-snug text-gray-800 font-serif italic">
            Estudiante de desarrollo web enfocada en la creación de interfaces minimalistas y funcionales. 
            Me apasiona la intersección entre el diseño editorial clásico y las tecnologías modernas.
          </p>
          
          <div class="mt-8 pt-8 border-t border-gray-300 italic text-lg font-serif">
            Basado en Valencia, España.
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,900;1,400&display=swap');

.font-serif {
  font-family: 'Playfair Display', serif;
}

.font-helvetica {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}

/* Evita que el navegador intente arrastrar la imagen como un objeto/archivo */
img {
  -webkit-user-drag: none;
  user-drag: none;
}
</style>
