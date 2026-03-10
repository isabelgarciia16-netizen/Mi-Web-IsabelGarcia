import { createRouter, createWebHashHistory } from "vue-router"

// IMPORTACIONES
import Home from "@/pages/home/Home.vue"
import Proyectos from "@/pages/proyectos/Proyectos.vue"
import ProyectosCategoria from "@/pages/proyectos/ProyectosCategoria.vue"
import SobreMi from "@/pages/sobre-mi/SobreMi.vue"
import Contacto from "@/pages/contacto/Contacto.vue"
import ProyectosDetalle from "@/pages/proyectos/ProyectosDetalle.vue"
import ProyectosLayout from "@/pages/proyectos/ProyectosLayout.vue" // <--- IMPORTANTE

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
      component: ProyectosLayout,
      children: [
        {
          path: "",
          name: "proyectos-home",
          component: Proyectos
        },
        {
          path: ":categoria",
          name: "proyectos-categoria",
          component: ProyectosCategoria
        },
        {
          path: "detalle/:id",
          name: "proyecto-detalle",
          component: ProyectosDetalle
        }
      ]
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