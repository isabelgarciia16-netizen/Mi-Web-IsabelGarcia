<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-vue-next"
</script>

<template>

<section class="flex flex-col items-center justify-center text-center gap-6 py-24">

<h1 class="text-5xl font-bold">
Hola, soy Isabel 👋
</h1>

<p class="text-lg text-muted-foreground max-w-xl">
Portfolio de diseño web y apps interactivas donde muestro algunos de los
proyectos que he desarrollado durante mis estudios.
</p>

<Button size="lg" variant="default" class="flex gap-2">
Ver proyectos
<ArrowRight class="w-4 h-4" />
</Button>

</section>

</template>