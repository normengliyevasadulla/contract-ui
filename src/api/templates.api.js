import { api } from '@/utils/api/index.js'
import { method } from 'lodash'

export function ApiGetAllTemplates(page = 0, size = null, search = null) {
  return api({
    url: 'director/getAllTemplate',
    method: 'GET',
    params: {
      page,
      size,
      search
    }
  })
}

export function ApiGetAssignTemplates(page, size, title = null) {
  return api({
    url: 'operator/get-assigned-template-by-search',
    method: 'GET',
    params: {
      page,
      size,
      title
    }
  })
}

export function ApiOperatorAssign(templateId, payload) {
  return api({
    url: `director/templates/${templateId}/assign`,
    method: 'POST',
    data: payload
  })
}

export function ApiCreateTemplate(form) {
  return api({
    url: 'director/upload',
    method: 'POST',
    data: form,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function ApiEditTemplate(id, form) {
  return api({
    url: `director/update/${id}/template`,
    method: 'PUT',
    data: form,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function ApiDeleteTemplate(id) {
  return api({
    url: `director/delete/${id}/template`,
    method: 'DELETE'
  })
}

export function ApiViewTemplate(templateId) {
  return api({
    url: `director/templates/view/${templateId}`,
    method: 'GET',
    responseType: 'blob'
  })
}

export function ApiGetAssignTemplateOperators(id) {
  return api({
    url: `operator/get-operator-template-assigned/${id}`,
    method: 'GET'
  })
}

export function ApiGetOperatorPermission() {
  return api({
    url: 'operator/get-assigned-operator',
    method: 'GET'
  })
}
