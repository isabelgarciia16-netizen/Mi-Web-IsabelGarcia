<script setup lang="ts">
import { ref, onUnmounted } from 'vue'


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
  <section class="min-h-screen bg-[#0a0a0a] text-[#F3F3F3] p-6 md:p-12 lg:p-20 pt-28 md:pt-32 font-serif overflow-hidden select-none">
    
    <div class="flex justify-between items-start mb-16 uppercase text-[10px] tracking-[0.2em] font-helvetica font-bold">
      <div>
        BY ISABEL GARCÍA<br />
         2026
      </div>
      <div class="italic text-gray-400 tracking-normal normal-case font-serif">(presentación)</div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
      
      <div class="md:col-span-5 relative">
        <div class="aspect-[3/4] overflow-hidden bg-transparent shadow-sm">
          <img 
            :src="mainPhotoSrc" 
            alt="Retrato" 
            class="w-full h-full object-cover pointer-events-none"
          />
        </div>
        
        <div 
          class="absolute -top-12 -right-12 w-32 h-40 md:w-60 md:h-[19.5rem] bg-white p-2 md:p-3 pb-5 md:pb-8 shadow-2xl z-20 cursor-grab active:cursor-grabbing touch-none"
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
          <div class="absolute inset-0 bg-white/5 pointer-events-none"></div>
        </div>
      </div>

      <div class="md:col-span-7 flex flex-col h-full text-right">
        <div class="mb-10">
          <h1 class="text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter">
            Isabel García <br />
            <span class="font-helvetica font-black uppercase text-4xl md:text-6xl lg:text-7xl block mt-2">
              DESIGNER <br /> 
            </span>
          </h1>
        </div>

        <div class="mt-auto ml-auto max-w-lg">
          <p class="text-xl md:text-2xl leading-snug text-gray-300 font-serif italic">
            Estudiante de diseño y desarrollo web enfocada en la creación de interfaces . Me apasiona la intersección entre el diseño editorial clásico, la fotografía y las tecnologías modernas como el modelado 3D.
            
            Construyo soluciones visuales donde la estética de la imagen y la estructura digital conviven en equilibrio.
          </p>
          
          <div class="mt-8 pt-8 border-t border-gray-700 italic text-lg font-serif text-gray-300">
            Basado en Valencia, España.
          </div>
        </div>
      </div>

    </div>
  </section>

  <section class="bg-[#0a0a0a] text-[#F3F3F3] p-6 md:p-12 lg:p-20 font-serif border-t border-gray-900">
  
  <div class="mb-20">
    <h2 class="text-6xl md:text-8xl lg:text-9xl font-serif italic tracking-tighter opacity-90">
      About (me)
    </h2>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
    
    <div class="space-y-6">
      <h3 class="font-helvetica font-black uppercase text-[10px] tracking-[0.2em] text-gray-500 border-b border-gray-800 pb-2">
        Visual Focus
      </h3>
      <div class="aspect-square w-full border border-dashed border-gray-700 rounded-full flex items-center justify-center bg-white/5 group hover:border-white transition-all duration-700">
        <span class="font-helvetica text-[9px] uppercase tracking-widest text-gray-600 group-hover:text-white text-center px-4">
          [ Espacio para Animación / Render 3D ]
        </span>
      </div>
    </div>

    <div class="space-y-6">
      <h3 class="font-helvetica font-black uppercase text-[10px] tracking-[0.2em] text-gray-500 border-b border-gray-800 pb-2">
        Philosophy
      </h3>
      <div class="space-y-4 font-serif italic text-lg text-gray-400 leading-snug">
        <p>"Entiendo el diseño como un sistema: desde la composición editorial hasta la arquitectura de una interfaz web."</p>
      </div>
    </div>

    <div class="space-y-6">
      <h3 class="font-helvetica font-black uppercase text-[10px] tracking-[0.2em] text-gray-500 border-b border-gray-800 pb-2">
        Languages
      </h3>
      <div class="space-y-4">
        <div>
          <p class="font-helvetica font-bold text-sm uppercase">Castellano</p>
          <p class="font-serif italic text-xs text-gray-500">Nativo</p>
        </div>
        <div>
          <p class="font-helvetica font-bold text-sm uppercase">Inglés</p>
          <p class="font-serif italic text-xs text-gray-500">Nivel Avanzadol</p>
        </div>
        <div>
          <p class="font-helvetica font-bold text-sm uppercase">Alemán</p>
          <p class="font-serif italic text-xs text-gray-500">Nivel básico</p>
        </div>
      </div>
    </div>

    <div class="space-y-6">
      <div class="space-y-6">
        <p class="text-sm font-sans leading-relaxed text-gray-300">
          Traduzco conceptos en experiencias interactivas mediante <span class="text-white font-bold">Java, JavaScript y TypeScript</span>. Mi ecosistema se completa con el dominio del <span class="text-white font-bold">Pack Adobe</span> y modelado en <span class="text-white font-bold">Blender</span>.
        </p>
        
        <div class="flex flex-wrap gap-2 pt-2">
          <div title="Photoshop" class="w-8 h-8 border border-gray-700 flex items-center justify-center text-[10px] font-bold hover:bg-white hover:text-black transition-all cursor-default">Ps</div>
          <div title="Illustrator" class="w-8 h-8 border border-gray-700 flex items-center justify-center text-[10px] font-bold hover:bg-white hover:text-black transition-all cursor-default">Ai</div>
          <div title="InDesign" class="w-8 h-8 border border-gray-700 flex items-center justify-center text-[10px] font-bold hover:bg-white hover:text-black transition-all cursor-default">Id</div>
          <div title="Premiere" class="w-8 h-8 border border-gray-700 flex items-center justify-center text-[10px] font-bold hover:bg-white hover:text-black transition-all cursor-default">Pr</div>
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


img {
  -webkit-user-drag: none;
  user-drag: none;
}
</style>
