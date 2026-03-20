<script setup>
import { defineProps } from 'vue'
import { ElInput, ElSelect } from 'element-plus'
import { ref, computed } from 'vue'
const props = defineProps({
  formItem: {
    type: Array,
    default: () => []
  }
})
const setFormItemCol = computed(() => {
  return props.formItem.map((item) => ({
    ...item,
    col: { xs: 24, sm: 12, md: 8, lg: 6, xl: 4 }
  }))
})
console.log(setFormItemCol)

const emit = defineEmits(['search'])
const isComp = (comp) => {
  return (
    {
      input: ElInput,
      select: ElSelect
    }[comp] || ElInput
  )
}
const formData = ref({})
const handleSearch = () => {
  console.log(formData.value)
  emit('search', formData.value)
}
const formRef = ref()
const handleReset = (formEl) => {
  if (!formEl) return
  formEl.resetFields()
  emit('search', formData.value)
  console.log(formData)
}
</script>
<template>
  <el-form ref="formRef" :model="formData">
    <el-row :gutter="24">
      <el-col v-for="item in setFormItemCol" :key="item.prop" v-bind="item.col">
        <el-form-item :label="item.label" :prop="item.prop">
          <component
            :is="isComp(item.comp)"
            :placeholder="item.placeholder"
            v-model="formData[item.prop]"
          >
            <template v-if="item.comp === 'select'">
              <el-option
                v-for="option in item.options"
                :key="option.value"
                :label="option.label"
                :value="option.value"
              ></el-option>
            </template>
          </component>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-button type="primary" @click="handleSearch">查询</el-button>
      <el-button type="info" @click="handleReset(formRef)">重置</el-button>
    </el-row>
  </el-form>
</template>

<style lang="scss" scoped></style>
