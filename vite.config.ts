import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { analyzer } from 'vite-bundle-analyzer'
import AutoImport from "unplugin-auto-import/vite";
// import ElementPlusStyle from 'unplugin-element-plus/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [ 
    vue(), 
     AutoImport({
      imports: [
          'vue', 
           {
            'src/util': ['sum'], 
          }
        ],
     resolvers: [ElementPlusResolver()], // 这里用于解决
     }), 
   ,
     Components({
      resolvers: [ElementPlusResolver()],
    }),

    // ElementPlusStyle({
    //   // 选项
    //   useSource: true
    // }),
    analyzer()
  ] ,
  build: {
    // minify: false, // 禁用代码压缩混淆
  }
})
