import { ElButton, ElMessage } from 'element-plus'

// 组件列表
const components = [ElButton, ElMessage ]

// 插件安装方法
const install = (app :any) => {
  components.forEach((component) => {
    app.component(component.name, component)
  })

  // 挂载全局方法
  app.config.globalProperties.$message = ElMessage 
}

export default {
  install,
  ElMessage
}
