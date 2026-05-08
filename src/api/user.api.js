import { api } from '@/utils/api/index.js'
import { method } from 'lodash'

export function ApiGetAllUser(
  page = 0,
  size,
  fullName = null,
  status = null,
  role = null
) {
  return api({
    url: 'operator/users/by-organisation',
    method: 'GET',
    params: {
      page,
      size,
      fullName,
      status,
      role
    }
  })
}

export function ApiGetMe() {
  return api({
    url: 'auth/me',
    method: 'GET'
  })
}

export function ApiGetOneUser(id) {
  return api({
    url: 'user',
    method: 'GET',
    pk: id
  })
}

export function ApiGetAllOperators() {
  return api({
    url: 'user/operators',
    method: 'GET'
  })
}

export function ApiGivePermission(form) {
  return api({
    url: 'user/give-permission',
    method: 'PUT',
    data: form
  })
}

export function ApiChangeRoleUser(userId, role) {
  return api({
    url: `auth/users/${userId}/role`,
    method: 'PATCH',
    data: role
  })
}

export function ApiChangeStatusUser(id, status) {
  return api({
    url: `auth/users/${id}/status`,
    method: 'PATCH',
    data: status
  })
}

export function ApiCreateUser(form) {
  return api({
    url: 'director/add',
    method: 'POST',
    data: form
  })
}

export function ApiEditUser(userId, form) {
  return api({
    url: 'director/update',
    method: 'PUT',
    pk: userId,
    data: form
  })
}

export function ApiEditPasswordUser(
  id,
  newPassword = null,
  confirmPassword = null
) {
  return api({
    url: `auth/${id}/update-password`,
    method: 'PATCH',
    params: {
      newPassword,
      confirmPassword
    }
  })
}

export function ApiDeleteUser(userId) {
  return api({
    url: `director/delete`,
    method: 'DELETE',
    pk: userId
  })
}

export function ApiGetOperatorPermissions() {
  return api({
    url: 'operator/get-assigned-operator',
    method: 'GET'
  })
}

export function ApiGetContractsAssignOperatorPermissions() {
  return api({
    url: 'operator/get-assigned-contract-operator',
    method: 'GET'
  })
}
