<template>
  <div class="revista-wrapper font-helvetica">
    <div class="instrucciones">Click o arrastra para pasar página</div>

    <div
      class="book"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerCancel"
      @pointerleave="onPointerLeave"
    >
      <img
        v-if="currentPageSrc"
        :src="currentPageSrc"
        alt="Página de revista"
        :style="{ transform: `translateX(${dragOffsetX}px)` }"
      />
      <div
        v-else
        class="placeholder"
        :style="{ transform: `translateX(${dragOffsetX}px)` }"
      >
        Sin páginas
      </div>
    </div>

    <div class="controls">
      <button type="button" class="control-btn" :disabled="currentPageIndex === 0" @click="prevPage">
        Anterior
      </button>
      <span class="counter">Página {{ currentPageIndex + 1 }} / {{ totalPages }}</span>
      <button type="button" class="control-btn" :disabled="currentPageIndex >= totalPages - 1" @click="nextPage">
        Siguiente
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps({
  pages: {
    type: Array as () => string[],
    default: () => [],
  },
  portada: String,
  pagina1: String,
  pagina2: String,
  contraportada: String,
})

const currentPageIndex = ref(0)
const pointerStartX = ref(0)
const pointerStartY = ref(0)
const pointerActive = ref(false)
const pointerMoved = ref(false)
const dragOffsetX = ref(0)

const allPages = computed(() => {
  if (props.pages.length > 0) return props.pages.filter(Boolean)
  return [props.portada, props.pagina1, props.pagina2, props.contraportada].filter(Boolean) as string[]
})

const totalPages = computed(() => allPages.value.length)
const currentPageSrc = computed(() => allPages.value[currentPageIndex.value] ?? '')

const nextPage = () => {
  if (currentPageIndex.value < totalPages.value - 1) {
    currentPageIndex.value += 1
  }
}

const prevPage = () => {
  if (currentPageIndex.value > 0) {
    currentPageIndex.value -= 1
  }
}

const onPointerDown = (event: PointerEvent) => {
  pointerActive.value = true
  pointerMoved.value = false
  pointerStartX.value = event.clientX
  pointerStartY.value = event.clientY
  dragOffsetX.value = 0
  const target = event.currentTarget as HTMLElement | null
  if (target) {
    target.setPointerCapture(event.pointerId)
  }
}

const onPointerMove = (event: PointerEvent) => {
  if (!pointerActive.value) return
  const deltaX = event.clientX - pointerStartX.value
  const deltaY = event.clientY - pointerStartY.value
  if (Math.abs(deltaX) > 6 || Math.abs(deltaY) > 6) {
    pointerMoved.value = true
  }
  dragOffsetX.value = Math.max(-80, Math.min(80, deltaX))
}

const onPointerUp = (event: PointerEvent) => {
  if (!pointerActive.value) return
  pointerActive.value = false

  const deltaX = event.clientX - pointerStartX.value
  const deltaY = event.clientY - pointerStartY.value
  const absX = Math.abs(deltaX)
  const absY = Math.abs(deltaY)
  const swipeThreshold = 35

  if (absX >= swipeThreshold && absX > absY) {
    if (deltaX < 0) nextPage()
    if (deltaX > 0) prevPage()
  } else if (!pointerMoved.value) {
    nextPage()
  }

  const target = event.currentTarget as HTMLElement | null
  if (target?.hasPointerCapture(event.pointerId)) {
    target.releasePointerCapture(event.pointerId)
  }
  dragOffsetX.value = 0
}

const onPointerCancel = () => {
  pointerActive.value = false
  pointerMoved.value = false
  dragOffsetX.value = 0
}

const onPointerLeave = () => {
  if (!pointerActive.value) return
  onPointerCancel()
}

watch(allPages, () => {
  currentPageIndex.value = 0
})
</script>

<style scoped>
.revista-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 14px;
  padding: 24px 0;
  width: 100%;
}

.book {
  width: min(100%, 420px);
  aspect-ratio: 3 / 4;
  position: relative;
  border: 0;
  padding: 0;
  background: #f2f2f2;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.16);
  transform: perspective(1600px) rotateY(-9deg);
  transition: transform 240ms ease, box-shadow 240ms ease;
  cursor: pointer;
  touch-action: pan-y;
}

.book:hover {
  transform: perspective(1600px) rotateY(-4deg) translateY(-2px);
  box-shadow: 0 22px 52px rgba(0, 0, 0, 0.18);
}

.book img,
.book .placeholder {
  transition: transform 160ms ease;
}

img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #fff;
}

.placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #999;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.instrucciones {
  font-size: 9px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #bbb;
}

.controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.control-btn {
  padding: 6px 10px;
  border: 1px solid rgba(0, 0, 0, 0.25);
  background: #fff;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
}

.control-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.counter {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: rgba(0, 0, 0, 0.65);
}

.font-helvetica {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
</style>
