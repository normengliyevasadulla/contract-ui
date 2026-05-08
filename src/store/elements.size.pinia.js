import { defineStore } from 'pinia'

const useUIStore = defineStore('ui', {
  state: () => ({
    size: 'large'
  }),
  actions: {
    updateSize(breakpoint = 490) {
      this.size = window.innerWidth <= breakpoint ? 'middle' : 'large'
    },
    initResizeListener(breakpoint = 490) {
      this.updateSize(breakpoint)
      window.addEventListener('resize', () => this.updateSize(breakpoint))
    }
  }
})

export default useUIStore