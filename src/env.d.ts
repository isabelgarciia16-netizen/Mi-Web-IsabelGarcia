/// <reference types="vite/client" />

// Vue SFC typing
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, any>
  export default component
}

// Allow custom element for model-viewer in templates
declare module 'vue' {
  interface GlobalComponents {
    'model-viewer': any
  }
}

export {}
