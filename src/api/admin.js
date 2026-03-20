import request from '@/utils/request'

//登录
export const login = (obj) => request.post('/user/login', obj)

//知识文章
export const getCategoryList = () => request.get('/knowledge/category/tree')

export const getKnowledgeArticleList = (params) =>
  request.get('/knowledge/article/page', { params })

export const uploadFile = (obj) =>
  request.post('/file/upload', obj, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })

export const addKnowledgeArticle = (obj) =>
  request.post('/knowledge/article', obj)

export const getarticleDetail = (id) => request.get(`/knowledge/article/${id}`)

export const updateKnowledgeArticle = (id, obj) =>
  request.put(`/knowledge/article/${id}`, obj)

export const changeKnowledgeArticleStatus = (id, status) =>
  request.put(`/knowledge/article/${id}/status`, { status })

export const deleteKnowledgeArticle = (id) =>
  request.delete(`/knowledge/article/${id}`)

//咨询记录
export const getConsultationRecordList = (params) =>
  request.get('/psychological-chat/sessions', { params })

export const getConsultationRecordDetail = (sessionId) =>
  request.get(`/psychological-chat/sessions/${sessionId}/messages`)

//情绪管理
export const getEmotionList = (params) =>
  request.get('/emotion-diary/admin/page', { params })

export const deleteEmotionRecord = (id) =>
  request.delete(`/emotion-diary/admin/${id}`)

//数据分析
export const getEmotionDataAnalysis = () =>
  request.get('/data-analytics/overview')

//退出登录
export const logout = () => request.post('/user/logout')
