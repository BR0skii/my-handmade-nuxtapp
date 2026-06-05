<template lang="pug">
  .container
    el-card.box-card
      div(slot="header" class="clearfix")
        span 电商首页
      //- 这里的数据在查看网页源代码时是直接输出在 HTML 里的
      el-row(:gutter="20")
        el-col(:span="8" v-for="product in products" :key="product.id")
          .product-item
            el-image(:src="product.image" fit="contain" class="product-img")
            h3.title {{ product.title }}
            p.price $ {{ product.price }}
            el-button(type="primary" size="small" plain) 加入购物车
      nuxt-link(to="/lifecycle") 生命周期页
  </template>

  <script>
  export default {
    name: 'IndexPage',

    // 【核心考点】asyncData 是 Nuxt2 SSR 的灵魂
    // 这里的 $axios 是由 @nuxtjs/axios 模块注入到 context 中的
    async asyncData({ $axios }) {
      try {
        // 在服务端直接请求 FakeStoreAPI
        const products = await $axios.$get('/products?limit=6')
        // 返回的对象会直接与 Vue 组件的 data() 合并
        return { products }
      } catch (error) {
        console.error('Fetch error:', error)
        return { products: [] }
      }
    },

    data() {
      return {
        // 如果有仅限客户端交互的状态，放在这里
      }
    },

    mounted() {
      // 这里的代码只会在浏览器端执行
      console.log('组件挂载完毕，当前是客户端')
    }
  }
  </script>

  <style lang="scss" scoped>
  // 测试 SCSS 嵌套和变量
  $primary-color: #409EFF;

  .container {
    padding: 40px;
    max-width: 1200px;
    margin: 0 auto;

    .product-item {
      text-align: center;
      margin-bottom: 20px;
      padding: 10px;
      transition: transform 0.3s;

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      }

      .product-img {
        height: 150px;
        width: 100%;
      }

      .title {
        font-size: 14px;
        color: #333;
        margin: 10px 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .price {
        color: $primary-color;
        font-weight: bold;
        font-size: 18px;
      }
    }
  }
  </style>
