<script setup lang="ts">
// import { ref } from 'vue'
// import * as Vue from 'vue' 
// const allkey = Object.keys(Vue)

import { ElMessage } from 'element-plus'
import {sum2} from '../util'

ElMessage.error(`xxxx`)
defineProps<{ msg: string }>()

const count = ref(0)
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button> 
    <el-button type="primary">Element Plus Button</el-button>
    <p>{{sum2(1,2)}}</p> 
    <!-- {{allkey}} -->
  </div> 
</template>