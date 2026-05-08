import { api } from '@/utils/api/index.js'
import { method } from 'lodash'

export function ApiGetAllContracts(page, size, title = null) {
  return api({
    url: 'operator/contracts',
    method: 'GET',
    params: {
      page,
      size,
      title
    }
  })
}

export function ApiGetOrganizationContracts(
  name,
  page,
  size,
  title = null
) {
  return api({
    url: `admin/organizations-name/contracts`,
    method: 'GET',
    params: {
      page,
      size,
      title,
      name
    }
  })
}

export function ApiViewOrganizationContracts(id) {
  return api({
    url: `admin/contracts/view/${id}`,
    method: 'GET',
    responseType: 'blob'
  })
}

export function ApiDeleteContract(id) {
  return api({
    url: `operator/delete-contract/${id}`,
    method: 'DELETE'
  })
}

export function ApiGetContractValues(id) {
  return api({
    url: `operator/contracts-value/${id}`,
    method: 'GET'
  })
}

export function ApiEditContracts(id, newContract) {
  return api({
    url: `operator/update-contract/${id}`,
    method: 'PUT',
    data: newContract
  })
}

export function ApiGetAssignContractsOperators(id) {
  return api({
    url: `operator/get-operator-assigned/${id}`,
    method: 'GET'
  })
}

export function ApiGetOperatorPermission() {
  return api({
    url: "operator/get-assigned-contract-operator",
    method: "GET"
  })
}