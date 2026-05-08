import { api } from '@/utils/api/index.js'

export function ApiGetContracts(id) {
  return api({
    url: `operator/keys/${id}`,
    method: 'GET'
  })
}

export function ApiCreateContracts(payload) {
  return api({
    url: 'operator/create',
    method: 'POST',
    data: payload
  })
}

export function ApiPutSwitchValue(payload) {
  return api({
    url: 'director/template-keys/status',
    method: 'PUT',
    data: payload
  })
}

export function ApiGetGenerate(body) {
  return api({
    url: 'operator/contracts/generate',
    method: 'POST',
    data: body
  })
}

export function ApiGetAllOperator(templateId, page = 0, size = 30, search) {
  return api({
    url: 'director/get-operator-by-organisation',
    method: 'GET',
    params: {
      page,
      size,
      search,
      templateId
    }
  })
}

export function ApiGetAllContractOperator(
  contractId,
  page = 0,
  size = 30,
  search
) {
  return api({
    url: 'director/get-operator-by-organisation-contract',
    method: 'GET',
    params: {
      page,
      size,
      search,
      contractId
    }
  })
}

export function ApiOperatorAssign(contractId, payload) {
  return api({
    url: `operator/contracts/${contractId}/assign`,
    method: 'POST',
    data: payload
  })
}
