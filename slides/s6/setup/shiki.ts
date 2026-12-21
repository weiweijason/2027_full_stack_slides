import { defineShikiSetup } from '@slidev/types'

// 程式碼視窗是深色背景，淺色與深色模式都使用深色的上色主題
export default defineShikiSetup(() => ({
  themes: {
    dark: 'github-dark',
    light: 'github-dark',
  },
}))
