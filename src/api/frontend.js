import request from '@/utils/request'

//注册
export const register = (data) => request.post('/user/add', data)

//开始会话
export const startSession = (data) =>
  request.post('/psychological-chat/session/start', data)

//分页查询会话
export const getSessionList = (params) =>
  request.get('/psychological-chat/sessions', { params })

//删除会话
export const deleteSession = (sessionId) =>
  request.delete(`/psychological-chat/sessions/${sessionId}`)

//获取正在会话的消息列表
export const getCurrentMessageList = (sessionId) =>
  request.get(`/psychological-chat/sessions/${sessionId}/messages`)

//获取当前会话的用户情感分析结果
export const getCurrentEmotion = (sessionId) =>
  request.get(`/psychological-chat/session/${sessionId}/emotion`)

//情绪日记部分
export const submitEmotionDiary = (data) => request.post('/emotion-diary', data)

//知识库部分
export const getKnowledgeList = (params) =>
  request.get('/knowledge/article/page', { params })

//知识文章详情
export const getKnowledgeDetail = (id) =>
  request.get(`/knowledge/article/${id}`)
