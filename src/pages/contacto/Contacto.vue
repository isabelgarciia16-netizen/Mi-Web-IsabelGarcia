<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  description: ''
})

const isSubmitting = ref(false)

const handleSubmit = () => {
  isSubmitting.value = true
  setTimeout(() => {
    alert('Mensaje enviado con éxito.')
    isSubmitting.value = false
    form.value = { firstName: '', lastName: '', email: '', description: '' }
  }, 1000)
}
</script>

<template>
  <section class="min-h-screen bg-white text-black p-6 md:p-12 lg:p-20 font-sans selection:bg-black selection:text-white">
    
    <div class="mt-12 mb-24">
      <h1 class="text-[14vw] md:text-[12vw] font-helvetica font-black leading-[0.8] tracking-tighter uppercase">
        Contact <br /> Me
      </h1>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-16">
      
      <div class="md:col-span-4 space-y-10 text-[10px] uppercase tracking-[0.2em] font-bold">
        
        <div class="pb-10 border-b border-gray-100 space-y-8">
          <div>
            <p class="text-gray-400 mb-2">Email</p>
            <a href="mailto:isabelgarciia16@gmail.com" class="text-black text-xl lowercase tracking-tighter block hover:opacity-50 transition-opacity">
              isabelgarciia16@gmail.com
            </a>
          </div>

          <div>
            <p class="text-gray-400 mb-2">Teléfono</p>
            <a href="tel:+34684199275" class="text-black text-xl tracking-tighter block hover:opacity-50 transition-opacity">
              +34 684 19 92 75
            </a>
          </div>

          <div>
            <p class="text-gray-400 mb-2">Instagram</p>
            <a href="https://instagram.com/flakka999_" target="_blank" class="text-black text-xl lowercase tracking-tighter block hover:opacity-50 transition-opacity">
              @flakka999_
            </a>
          </div>
        </div>

        <div>
          <p class="text-gray-400 mb-2">Location</p>
          <p class="text-black text-sm">Valencia, España</p>
          <div class="mt-4">
            <div class="w-full aspect-[4/3] overflow-hidden rounded-lg border border-black/10">
              <iframe
                title="Mapa UPV"
                class="h-full w-full"
                src="https://www.google.com/maps?q=Facultad%20de%20Bellas%20Artes%20UPV%20Valencia&output=embed"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        <div class="pt-10">
          <router-link to="/" class="text-gray-300 hover:text-black transition-colors flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            Volver
          </router-link>
        </div>
      </div>

      <div class="md:col-span-8">
        <form @submit.prevent="handleSubmit" class="space-y-14">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div class="flex flex-col gap-3">
              <label class="text-[9px] uppercase font-black tracking-widest text-gray-400">Nombre</label>
              <input v-model="form.firstName" type="text" required class="border-b border-gray-200 py-3 focus:border-black outline-none transition-all bg-transparent" />
            </div>
            <div class="flex flex-col gap-3">
              <label class="text-[9px] uppercase font-black tracking-widest text-gray-400">Apellidos</label>
              <input v-model="form.lastName" type="text" class="border-b border-gray-200 py-3 focus:border-black outline-none transition-all bg-transparent" />
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <label class="text-[9px] uppercase font-black tracking-widest text-gray-400">Email</label>
            <input v-model="form.email" type="email" required class="border-b border-gray-200 py-3 focus:border-black outline-none transition-all bg-transparent" />
          </div>

          <div class="flex flex-col gap-3">
            <label class="text-[9px] uppercase font-black tracking-widest text-gray-400">Descripción del proyecto</label>
            <textarea v-model="form.description" rows="1" class="border-b border-gray-200 py-3 focus:border-black outline-none resize-none transition-all bg-transparent"></textarea>
          </div>

          <div class="pt-6">
            <button 
              type="submit" 
              :disabled="isSubmitting"
              class="bg-black text-white px-14 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-gray-800 transition-all disabled:bg-gray-200"
            >
              {{ isSubmitting ? 'Enviando...' : 'Enviar' }}
            </button>
          </div>
        </form>
      </div>
    </div>

  </section>
</template>

<style scoped>
.font-helvetica {
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
</style>
