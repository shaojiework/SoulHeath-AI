<script setup>
import {
  getConsultationRecordList,
  getConsultationRecordDetail
} from '@/api/admin'
import { ref, onMounted } from 'vue'

const tableData = ref()
const pagination = ref({
  currentPage: 1,
  size: 10,
  total: 0
})
//获取咨询记录列表
const getTableData = async () => {
  const res = await getConsultationRecordList(pagination.value)
  tableData.value = res.records
  pagination.value.total = res.total
}
onMounted(() => {
  getTableData()
})

//分页处理
const handleChange = (page) => {
  pagination.value.currentPage = page
  getTableData()
}
//详情弹窗
const dialogVisible = ref(false)
//获取咨询记录详情
const consultationRecordDetail = ref()
const messageDetail = ref([])
const loading = ref(false)
const handleDetailClick = async (row) => {
  dialogVisible.value = true
  consultationRecordDetail.value = row
  loading.value = true
  const res = await getConsultationRecordDetail(row.id)
  console.log(res)
  messageDetail.value = res

  loading.value = false
}
</script>
<template>
  <div>
    <PageHeader title="咨询记录"></PageHeader>
    <el-table :data="tableData" style="width: 100%">
      <el-table-column label="会话ID" width="100">
        <template #default="{ row }">
          <el-avatar>{{ row.userNickname }}</el-avatar>
        </template>
      </el-table-column>
      <el-table-column label="情绪标签">
        <template #default="{ row }">
          <div class="session-title">{{ row.sessionTitle }}</div>
          <div class="session-preview">{{ row.lastMessageContent }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="messageCount" label="消息数" width="100" />
      <el-table-column prop="lastMessageTime" label="时间" width="100" />
      <el-table-column label="操作" width="100">
        <template #default="{ row }">
          <el-button type="primary" text @click="handleDetailClick(row)">
            查看详情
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
    <el-dialog
      title="咨询记录详情"
      v-model="dialogVisible"
      width="70%"
      :close-on-click-modal="false"
    >
      <div class="session-detail">
        <div class="detail-header">
          <div class="detail-row">
            <div class="detail-label">用户：</div>
            <div class="detail-value">
              {{ consultationRecordDetail.userNickname }}
            </div>
          </div>
          <div class="detail-row">
            <div class="detail-label">开始时间：</div>
            <div class="detail-value">
              {{ consultationRecordDetail.startedAt }}
            </div>
          </div>
          <div class="detail-row">
            <div class="detail-label">消息数：</div>
            <div class="detail-value">
              {{ consultationRecordDetail.messageCount }}
            </div>
          </div>
        </div>
        <div class="messages-container">
          <div class="messages-header">
            <h4>对话记录</h4>
          </div>
          <div class="messages-list" v-loading="loading">
            <div
              v-for="item in messageDetail"
              :key="item.id"
              class="message-item"
              :class="item.sendType === 1 ? 'user-message' : 'ai-message'"
            >
              <div class="message-header">
                <span class="sender">
                  {{ item.sendType === 1 ? '用户' : 'AI助手' }}
                </span>
                <span class="time">{{ item.createdAt }}</span>
              </div>
              <div class="message-content">{{ item.content }}</div>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <el-button type="primary" @click="dialogVisible = false">
          关闭
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>
<style scoped lang="scss">
.session-title {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}
.session-preview {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.session-detail {
  max-height: 70vh;
  overflow-y: auto;
  .detail-header {
    margin-bottom: 20px;
    padding: 16px;
    background: #f8f9fa;
    border-radius: 8px;
    border: 1px solid #e9ecef;
  }

  .detail-row {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    :last-child {
      margin-bottom: 0;
    }
    .detail-label {
      font-weight: 500;
      color: #495057;
      min-width: 80px;
      margin-right: 8px;
    }

    .detail-value {
      color: #333;
    }
  }
}
.messages-container {
  margin-top: 20px;
  .messages-header {
    margin-bottom: 16px;
    h4 {
      margin: 0;
      color: #333;
      font-size: 16px;
      font-weight: 500;
    }
  }
  .messages-list {
    max-height: 400px;
    overflow-y: auto;
    border: 1px solid #e9ecef;
    border-radius: 8px;
    padding: 16px;
    background: #fff;
    .message-item {
      margin-bottom: 12px;
      padding: 12px;
      border-radius: 8px;
      background: #f8f9fa;
      border: 1px solid #e9ecef;
      :last-child {
        margin-bottom: 0;
      }
      &.user-message {
        background: #e8f4fd;
      }

      &.ai-message {
        background: #f0f9f0;
      }
    }
    .message-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
      .sender {
        font-weight: 500;
        color: #333;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .time {
        font-size: 12px;
        color: #999;
      }

      .message-content {
        color: #333;
        line-height: 1.6;
        white-space: pre-wrap;
        margin-top: 8px;
        font-size: 14px;
      }
    }
  }
}
</style>
