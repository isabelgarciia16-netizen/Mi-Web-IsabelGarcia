import { createRouter, createWebHashHistory } from "vue-router"

import Home from "@/pages/home/Home.vue"
import Proyectos from "@/pages/proyectos/Proyectos.vue"
import ProyectosCategoria from "@/pages/proyectos/ProyectosCategoria.vue"
import SobreMi from "@/pages/sobre-mi/SobreMi.vue"
import Contacto from "@/pages/contacto/Contacto.vue"

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [

    {
      path: "/",
      name: "home",
      component: Home
    },

    {
      path: "/proyectos",
      name: "proyectos",
      component: Proyectos
    },

    {
      path: "/proyectos/:categoria",
      name: "proyectosCategoria",
      component: ProyectosCategoria
    },

    {
      path: "/sobre-mi",
      name: "sobreMi",
      component: SobreMi
    },

    {
      path: "/contacto",
      name: "contacto",
      component: Contacto
    }

  ]
})
