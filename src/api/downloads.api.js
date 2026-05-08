import { api } from '@/utils/api/index.js'

export function ApiGetAllDownloads(
  page = 0,
  size = 0,
  status = null,
  format = null
) {
  return api({
    url: 'operator/downloads/my',
    method: 'GET',
    params: {
      page,
      size,
      status,
      format
    }
  })
}

export function ApiPostDownload(id) {
  return api({
    url: `operator/downloads/${id}/download`,
    method: 'GET',
    responseType: 'blob'
  })
}
