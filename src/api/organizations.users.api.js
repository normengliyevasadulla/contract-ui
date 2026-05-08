import { api } from '@/utils/api/index.js'

export function ApiOrganizationUsers(
  id,
  page = 0,
  size = 0,
  status = null,
  fullName = null,
) {
  return api({
    url: `organisation/${id}/staff`,
    method: 'GET',
    params: {
      page,
      size,
      status,
      fullName, 
    }
  })
}

export function ApiCreateOrganizationUser(form) {
  return api({
    url: "admin/add",
    method: 'POST',
    data: form
  })
}

export function ApiEditOrganizationUser(id,form) {
  return api({
    url: `admin/update/${id}`,
    method: "PUT",
    data: form
  })
}

export function ApiDeleteOrganizationUser(id) {
  return api({
    url: `admin/delete/${id}`,
    method: 'DELETE'
  })
}

export function ApiPatchRoleOrganizationUser(id, role) {
  return api({
    url: `auth/users/${id}/role`,
    method: 'PATCH',
    data: role
  })
}

export function ApiPatchStatusOrganizationUser(id, status){
  return api({
    url: `auth/users/${id}/status`,
    method: 'PATCH',
    data: status
  })
}