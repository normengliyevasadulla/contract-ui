import { defineStore } from 'pinia'
import useCore from '@/store/core.pinia.js'
import { ApiGetAllDownloads, ApiPostDownload } from '../api/downloads.api'

const useDownload = defineStore('download', {
  state: () => ({
    generatedList: [],
    page: 0,
    size: 0,
    totalPages: 0,
    totalElements: 0,
    userLoader: false
  }),

  actions: {
    getGenerated({ page = this.page, size = this.size, status = null, format = null }) {
      this.userLoader = true
      const { switchStatus } = useCore()

      ApiGetAllDownloads(page, size, status, format)
        .then(({ data }) => {
          this.generatedList = data.content
          this.page = data.pageable.pageNumber
          this.totalPages = data.totalPages
          this.totalElements = data.totalElements
        })
        .catch((downloadsErr) => {
          switchStatus(downloadsErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    downloadFile(id) {
      const { setToast, switchStatus } = useCore()
      this.userLoader = true

      ApiPostDownload(id)
        .then((response) => {
          const blob = new Blob([response.data])
          const disposition = response.headers['content-disposition'] || ''
          const fileName = decodeURIComponent(
            disposition.match(/filename="?(.+?)"?$/)?.[1]
          )

          const link = document.createElement('a')
          link.href = URL.createObjectURL(blob)
          link.download = fileName
          link.click()
          URL.revokeObjectURL(link.href)
          setToast({
            type: 'success',
            locale: `DownloadsView.success`
          })
        })
        .catch((downloadErr) => {
          switchStatus(downloadErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    }
  }
})

export default useDownload
