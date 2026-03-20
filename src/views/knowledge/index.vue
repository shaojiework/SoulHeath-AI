<script setup>
import PageHeader from '@/components/PageHeader.vue'
import TableSearch from '@/components/TableSearch.vue'
import {
  getCategoryList,
  getKnowledgeArticleList,
  changeKnowledgeArticleStatus,
  deleteKnowledgeArticle
} from '@/api/admin'
import { onMounted, ref } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'

const formItem = ref([
  {
    comp: 'input',
    prop: 'title',
    label: '标题',
    placeholder: '请输入文章标题'
  },
  {
    comp: 'select',
    prop: 'category',
    label: '分类',
    placeholder: '请选择分类'
  },
  {
    comp: 'select',
    prop: 'status',
    label: '状态',
    placeholder: '请输入文章内容',
    options: [
      {
        label: '草稿',
        value: '0'
      },
      {
        label: '已发布',
        value: '1'
      },
      {
        label: '已下线',
        value: '2'
      }
    ]
  }
])
//分类列表
const categoryList = ref([])
onMounted(async () => {
  const res = await getCategoryList()

  categoryList.value = res.map((item) => ({
    label: item.categoryName,
    value: item.id
  }))
  formItem.value[1].options = [...categoryList.value]
})
console.log(formItem)
console.log(categoryList)

const pagination = ref({
  currentPage: 1,
  size: 5,
  total: 0
})
//表单
const tableData = ref([])
const handleSearch = async (formData) => {
  const params = {
    ...formData,
    ...pagination.value
  }
  const res = await getKnowledgeArticleList(params)
  console.log(res)
  tableData.value = res.records
  pagination.value.total = res.total
}
handleSearch()

const handleChange = (page) => {
  pagination.value.currentPage = page
  handleSearch()
}
//抽屉
const articleDrawerRef = ref(null)
// 添加
const articleAdd = () => {
  articleDrawerRef.value.open({})
}
// 编辑
const articleEdit = (row) => {
  console.log(row)
  articleDrawerRef.value.open(row)
}
// 编辑，新增成功回调
const handleSuccess = () => {
  handleSearch()
}

//发布
const handlePublish = (row) => {
  ElMessageBox.confirm(`确认发布文章${row.title}吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(async () => {
    await changeKnowledgeArticleStatus(row.id, 1)
    ElMessage.success('发布成功')
    handleSearch()
  })
}
//下线
const handleDownline = (row) => {
  ElMessageBox.confirm(`确认下线文章${row.title}吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    await changeKnowledgeArticleStatus(row.id, 2)
    ElMessage.success('下线成功')
    handleSearch()
  })
}
//删除
const handleDelete = (row) => {
  ElMessageBox.confirm(`确认删除文章${row.title}吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'danger'
  }).then(async () => {
    await deleteKnowledgeArticle(row.id)
    ElMessage.success('删除成功')
    handleSearch()
  })
}
</script>
<template>
  <div>
    <PageHeader title="知识库">
      <template #buttons>
        <el-button type="primary" @click="articleAdd">添加</el-button>
      </template>
    </PageHeader>
    <TableSearch :formItem="formItem" @search="handleSearch"></TableSearch>
    <el-table :data="tableData" style="width: 100%; margin-top: 25px">
      <el-table-column prop="title" label="文章标题" fixed="left">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon><Timer></Timer></el-icon>
            <span>{{ scope.row.title }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="categoryName" label="分类">
        <template #default="scope">
          <div style="display: flex; align-items: center">
            <el-icon><Timer></Timer></el-icon>
            <span>{{ scope.row.categoryName }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        prop="authorName"
        label="作者"
        width="150"
      ></el-table-column>
      <el-table-column
        prop="readCount"
        label="阅读量"
        width="150"
      ></el-table-column>
      <el-table-column
        prop="publishedAt"
        label="发布时间"
        width="150"
      ></el-table-column>
      <el-table-column label="操作" fixed="right">
        <template #default="scope">
          <el-button text type="primary" @click="articleEdit(scope.row)">
            编辑
          </el-button>
          <el-button
            @click="handlePublish(scope.row)"
            v-if="scope.row.status === 0 || scope.row.status === 2"
            text
            type="success"
          >
            发布
          </el-button>
          <el-button
            @click="handleDownline(scope.row)"
            type="warning"
            v-if="scope.row.status === 1"
            text
          >
            下线
          </el-button>
          <el-button @click="handleDelete(scope.row)" text type="danger">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      style="margin-top: 25px"
      v-model:current-page="pagination.currentPage"
      v-model:page-size="pagination.size"
      :page-sizes="[2, 3, 4, 5]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="pagination.total"
      @change="handleChange"
    />
    <ArticleDrawer
      ref="articleDrawerRef"
      :categoryList="categoryList"
      @success="handleSuccess"
    ></ArticleDrawer>
  </div>
</template>
