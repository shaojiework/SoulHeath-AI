<script setup>
import { getKnowledgeList } from '@/api/frontend'
import { onMounted, ref } from 'vue'
import { fileUploadBaseUrl } from '@/config'
import dayjs from 'dayjs'
import { useRouter } from 'vue-router'
const router = useRouter()
const iconBook = new URL('@/assets/images/book.png', import.meta.url).href

const knowledgeList = ref([])
onMounted(async () => {
  const params = {
    sortField: 'readCount',
    sortDirection: 'desc',
    currentPage: 1,
    size: 10
  }
  const res = await getKnowledgeList(params)
  // console.log(res)
  knowledgeList.value = res.records
  getPageList()
})
// 分页
const pagination = ref({
  currentPage: 1,
  size: 10,
  total: 0
})
// 文章列表
const articleList = ref([])
const getPageList = async () => {
  const params = {
    sortField: 'publishedAt',
    sortDirection: 'desc',
    ...pagination.value
  }
  const res = await getKnowledgeList(params)
  // console.log(res)
  articleList.value = res.records
  pagination.value.total = res.total
}
// 点击跳转详情页
const handleClick = (item) => {
  router.push(`/knowledge/article/${item.id}`)
}
</script>
<template>
  <div class="knowledge-container">
    <div class="header-section">
      <div class="header-content">
        <el-image :src="iconBook" alt="iconBook" />
        <h1>心理健康知识库</h1>
      </div>
    </div>
    <div class="content">
      <!-- 左侧菜单 -->
      <div class="recommend-section">
        <div class="section-title">推荐</div>
        <div class="recommend-list">
          <div
            v-for="item in knowledgeList"
            :key="item.id"
            class="recommend-item"
            @click="handleClick(item)"
          >
            <h4>{{ item.title }}</h4>
            <p class="read-count">
              <el-icon><Histogram /></el-icon>
              阅读量{{ item.readCount }}
            </p>
          </div>
        </div>
      </div>
      <!-- 右侧文章列表 -->
      <div class="article-list">
        <div
          v-for="item in articleList"
          :key="item.id"
          class="article-item"
          @click="handleClick(item)"
        >
          <el-image
            :src="
              item.coverImage
                ? fileUploadBaseUrl + item.coverImage
                : ' https://file.itndedu.com/psychology_ai.png'
            "
            style="width: 240px; height: 150px"
            alt="article"
          />
          <div class="info">
            <div class="title">
              <h3>{{ item.title }}</h3>
              <el-tag plain type="primary">{{ item.categoryName }}</el-tag>
            </div>
            <div style="margin-top: 10px">
              <div class="flex-box">
                <el-icon><Avatar /></el-icon>
                <span>{{ item.authorName }}</span>
              </div>
              <div class="flex-box">
                <el-icon><Clock /></el-icon>
                <span>{{ dayjs(item.publishedAt).format('YYYY-MM-DD') }}</span>
              </div>
              <div style="margin-top: 10px">
                <div class="flex-box">
                  <el-icon><Histogram /></el-icon>
                  <span>观看人数{{ item.readCount }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 分页组件 -->
    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="pagination.currentPage"
        v-model:page-size="pagination.size"
        :page-sizes="[5, 10, 15, 20]"
        :background="true"
        layout="total, sizes, prev, pager, next, jumper"
        :total="pagination.total"
        @change="getPageList"
      />
    </div>
  </div>
</template>
<style scoped lang="scss">
.knowledge-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);
  .flex-box {
    display: flex;
    align-items: center;
    span {
      margin-left: 10px;
    }
  }
  .header-section {
    background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
    color: white;
    padding: 48px;
    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
  .content {
    display: flex;
    gap: 20px;
    margin: 0 auto;
    width: 1200px;
    padding: 20px;
    .recommend-section {
      width: 280px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      padding: 15px;
      height: 400px;
      display: flex;
      flex-direction: column;
      .section-title {
        font-size: 12px;
        font-weight: 600;
        color: #374151;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
      }
      .recommend-list {
        display: flex;
        overflow-y: auto;
        flex-direction: column;
        gap: 1rem;
        .recommend-item {
          border-left: 4px solid #f59e0b;
          padding-left: 10px;
          cursor: pointer;
          .read-count {
            margin-top: 15px;
            font-size: 12px;
            color: #6b7280;
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
      }
    }
    .article-list {
      flex: 1;
      .article-item {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        padding: 15px;
        margin-bottom: 20px;
        display: flex;
        .info {
          margin-left: 20px;
          .title {
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
      }
    }
  }
  .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding-bottom: 30px;
  }
}
</style>
