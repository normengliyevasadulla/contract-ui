import { defineStore } from 'pinia'
import {
  ApiGetOrganizationContracts,
  ApiViewOrganizationContracts
} from '../api/contracts.api'
import useCore from '@/store/core.pinia.js'

const useOrganizationContracts = defineStore('contracts', {
  state: () => ({
    organizationContracts: [],
    page: 0,
    size: 0,
    totalPages: 0,
    totalElements: 0,
    modalOpen: false,
    fileUrl: null,
    mimeType: null,
    userLoader: true,
    fileLoader: true
  }),

  actions: {
    getOrganizationContracts(payload) {
      const { name, page, size, title } = payload
      const { switchStatus } = useCore()
      this.userLoader = true

      ApiGetOrganizationContracts(
        name,
        page ?? this.page,
        size ?? this.size,
        title
      )
        .then(({ data }) => {
          this.organizationContracts = data.content
          this.page = data.pageable.pageNumber
          this.totalPages = data.totalPages
          this.totalElements = data.totalElements
        })
        .catch((getError) => {
          switchStatus(getError)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    viewOrganizationContracts(id) {
      this.fileLoader = true
      const { switchStatus } = useCore()

      ApiViewOrganizationContracts(id)
        .then((response) => {
          this.mimeType =
            response.headers['content-type'] || 'application/octet-stream'
          const blob = new Blob([response.data], { type: this.mimeType })
          this.fileUrl = URL.createObjectURL(blob)
          this.modalOpen = true
        })
        .catch((err) => {
          switchStatus(err)
        })
        .finally(() => {
          this.fileLoader = false
        })
    },

    closeModal() {
      if (this.fileUrl) URL.revokeObjectURL(this.fileUrl)
      this.modalOpen = false
      this.fileUrl = null
      this.mimeType = null
    }
  }
})

export default useOrganizationContracts
