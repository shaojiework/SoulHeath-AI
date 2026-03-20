<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile } from '@/api/admin'
import { fileUploadBaseUrl } from '@/config/index'
import {
  addKnowledgeArticle,
  getarticleDetail,
  updateKnowledgeArticle
} from '@/api/admin'

import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
const imgURL = ref('')
defineProps({
  categoryList: {
    type: Array,
    default: () => []
  }
})
const defaultFormData = {
  title: '',
  content: '',
  coverImage: '',
  categoryId: '',
  summary: '',
  tags: '',
  id: ''
}
const formData = ref({ ...defaultFormData })
const isVisible = ref(false)
const open = async (row) => {
  isVisible.value = true
  if (row?.id) {
    //编辑
    console.log(row)
    const res = await getarticleDetail(row.id)
    console.log(res)
    formData.value = res
    imgURL.value = fileUploadBaseUrl + res.coverImage
  } else {
    //添加
    formData.value = { ...defaultFormData }
    imgURL.value = ''
    editorRef.value?.setHTML('')
    // editorRef.value.resetFields()
  }
}
defineExpose({ open })

//默认标签
const commonTags = [
  '情绪管理',
  '焦虑',
  '抑郁',
  '压力',
  '睡眠',

  '冥想',
  '正念',
  '放松',
  '心理健康',
  '自我成长',

  '人际关系',
  '工作压力',
  '学习方法',
  '生活技巧'
]

//上传图片
const beforeUpload = (file) => {
  const imgSize = file.size / 1024 / 1024

  if (!file.type.includes('image/png')) {
    ElMessage.error('请上传png格式的图片')
    return false
  }
  if (imgSize > 5) {
    ElMessage.error('图片大小不能超过5MB')
    return false
  }
  return true
}
const handleUploadRequest = async ({ file }) => {
  console.log(file)
  //UUID生成，使用crypto
  const businessId = crypto.randomUUID()

  const formUploadData = new FormData()
  formUploadData.append('file', file)
  formUploadData.append('businessId', businessId)
  formUploadData.append('businessType', 'ARTICLE')
  formUploadData.append('businessField', 'cover')
  const res = await uploadFile(formUploadData)

  imgURL.value = fileUploadBaseUrl + res.filePath
  formData.value.coverImage = res.filePath

  return formData
}
//删除图片
const handleRemove = () => {
  imgURL.value = ''
  formData.value.coverImage = ''
}

//富文本
const emit = defineEmits(['success'])
const btnPreview = ref(false)
const editorRef = ref(null)
const loading = ref(false)
//提交
const handleSubmit = async () => {
  await editorRef.value.validate()
  loading.value = true
  const { tagArray } = formData.value
  formData.value.tags = tagArray.join(',')
  delete formData.value.tagArray
  if (!formData.value.id) {
    //添加
    // console.log(formData)
    const res = await addKnowledgeArticle(formData.value)
    console.log(res)
  } else {
    //编辑
    // console.log(formData)
    const res = await updateKnowledgeArticle(formData.value.id, formData.value)
    console.log(res)
  }
  loading.value = false
  ElMessage.success(formData.value.id ? '编辑成功' : '添加成功')
  emit('success')
  isVisible.value = false
}
//取消
const handleCancel = () => {
  isVisible.value = false
}
//表单验证
const rules = ref({
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { max: 200, message: '文章标题不能超过200个字符', trigger: 'blur' }
  ],
  categoryId: [
    { required: true, message: '请选择文章分类', trigger: 'change' }
  ],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'blur' },
    { max: 5000, message: '文章内容不能超过5000个字符', trigger: 'blur' }
  ]
})
</script>
<template>
  <el-drawer
    v-model="isVisible"
    :title="formData.id ? '编辑文章' : '添加文章'"
    size="50%"
  >
    <el-form :model="formData" :rules="rules" ref="editorRef">
      <el-form-item label="文章标题" prop="title">
        <el-input
          v-model="formData.title"
          placeholder="请输入文章标题"
          maxlength="200"
          show-word-limit
          clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="categoryId">
        <el-select v-model="formData.categoryId" placeholder="请选择文章分类">
          <el-option
            v-for="item in categoryList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="文章摘要" prop="summary">
        <el-input
          v-model="formData.summary"
          placeholder="请输入文章摘要"
          type="textarea"
          :rows="4"
          maxlength="1000"
          show-word-limit
          clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="文章标签" prop="tags">
        <el-select
          v-model="formData.tagArray"
          placeholder="请输入文章标签"
          multiple
          filterable
          allow-create
          style="width: 100%"
        >
          <el-option
            v-for="tag in commonTags"
            :key="tag"
            :label="tag"
            :value="tag"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="封面图片">
        <div class="cover-upload">
          <el-upload
            class="avatar-uploader"
            action="#"
            :before-upload="beforeUpload"
            :http-request="handleUploadRequest"
            :show-file-list="false"
          >
            <div v-if="!imgURL" class="cover-placeholder">
              <p>点击上传封面图片</p>
            </div>
            <img v-else :src="imgURL" class="cover-image" alt="" />
          </el-upload>
          <div v-if="imgURL" class="cover-remove">
            <el-button size="small" type="danger" @click="handleRemove"
              >删除封面图片</el-button
            >
          </div>
        </div>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <QuillEditor
            v-model:content="formData.content"
            placeholder="请输入文章内容"
            theme="snow"
            contentType="html"
          ></QuillEditor>
        </div>
      </el-form-item>
    </el-form>
    <div v-if="btnPreview">
      <div class="preview-content">
        <h3>内容预览</h3>
        <div v-html="formData.content"></div>
      </div>
    </div>
    <template #footer>
      <el-button type="primary" @click="btnPreview = !btnPreview">{{
        btnPreview ? '关闭预览' : '预览效果'
      }}</el-button>
      <el-button type="primary" @click="handleCancel">取消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSubmit"
        >提交</el-button
      >
    </template>
  </el-drawer>
</template>
<style scoped lang="scss">
.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 400px;
  }
}
.cover-placeholder {
  width: 200px;
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #909399;
  background-color: #f5f7fa;
}
.cover-image {
  width: 200px;
  height: 120px;
  display: block;
}
</style>
