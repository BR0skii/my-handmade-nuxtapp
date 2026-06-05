// store/index.js
export const state = () => ({})

export const mutations = {}

export const actions = {
  // 这是 Nuxt 生命周期的第一步，仅在服务端运行
  nuxtServerInit (vuexContext, context) {
    console.log('0. [Nuxt Store] nuxtServerInit - 仅在服务端首屏加载时运行一次');
  }
}
