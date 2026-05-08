import { api } from '@/utils/api/index.js'

export function ApiGetAllOrganizations(
    page = 0,
    size = 0,
    name = null,
    address = null
) {
    return api({
      url:'organisation/search',
      method: 'GET',
      params: {
          page,
          size,
          name,
          address
      }
    })
}

export function ApiCreateOrganization(form) {
 return api({
    url: 'organisation/add',
    method: 'POST',
    data: form
  })
}

export function ApiEditOrganization(id, form) {
    return api({
      url: `organisation/update/${id}`,
      method: 'PUT',
      data: form
    })
}

export function ApiDeleteOrganization(id) {
    return api({
      url: `organisation/delete/${id}`,
      method: 'DELETE',
    })
}