<template lang="pug">
  div(style="padding: 20px;")
    h1 Nuxt 2 生命周期测试页面

    //- 使用 #[标签名] 可以实现文本内部的行内标签嵌套
    p 请分别观察 #[b 终端 (Terminal)] 和 #[b 浏览器控制台 (Console)] 的输出结果。

    nuxt-link(to="/") 返回首页 (触发客户端生命周期)
</template>

<script>
export default {
  name: 'LifecyclePage',

  // ==========================================
  // Nuxt 专属生命周期 (运行在服务端或客户端)
  // ==========================================

  middleware(context) {
    console.log('1. [Nuxt] middleware - 路由中间件 (处理鉴权等)');
  },

  validate({ params, query }) {
    console.log('2. [Nuxt] validate - 校验路由参数');
    return true; // 必须返回 true，否则会跳到 404
  },

  async asyncData(context) {
    console.log('3. [Nuxt] asyncData - 异步获取页面数据 (会合并到 Vue 实例的 data 中)');
    return { asyncMsg: 'Hello' };
  },

  // ==========================================
  // Vue 2 实例生命周期 (双端执行：服务端 + 客户端)
  // ==========================================

  beforeCreate() {
    console.log('4. [Vue] beforeCreate - 组件实例刚创建');
  },

  created() {
    console.log('5. [Vue] created - 组件实例创建完成');
  },

  // ==========================================
  // Nuxt 专属生命周期 (Nuxt 2.12+ 新版 fetch)
  // ==========================================

  async fetch() {
    // 注意：Nuxt 2.12 之后的 fetch 是在 created 之后执行的，并且可以通过 this 访问组件实例
    console.log('6. [Nuxt] fetch - 异步数据获取 (通常用于填充 Vuex 或组件本地状态)');
  },

  // ==========================================
  // Vue 2 实例生命周期 (仅客户端执行)
  // ==========================================

  beforeMount() {
    console.log('7. [Vue] beforeMount - 页面挂载前 (仅客户端)');
  },

  mounted() {
    console.log('8. [Vue] mounted - 页面挂载完成 (仅客户端)');
  },

  beforeDestroy() {
    console.log('9. [Vue] beforeDestroy - 组件销毁前 (仅客户端)');
  },

  destroyed() {
    console.log('10. [Vue] destroyed - 组件销毁完成 (仅客户端)');
  }
}
</script>
