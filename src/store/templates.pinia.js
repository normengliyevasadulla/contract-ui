import { defineStore } from 'pinia'
import {
  ApiCreateTemplate,
  ApiGetAllTemplates,
  ApiViewTemplate,
  ApiDeleteTemplate,
  ApiEditTemplate
} from '@/api/templates.api'
import useCore from '@/store/core.pinia.js'
import useModal from '@/composables/useModal.js'
import {
  ApiGetAssignTemplates,
  ApiGetOperatorPermission,
  ApiOperatorAssign
} from '../api/templates.api'

const useTemplates = defineStore('templates', {
  state: () => ({
    templates: [],
    operators: [],
    permission: [],
    fileUrl: null,
    mimeType: null,
    modalOpen: false,
    page: 0,
    size: [],
    totalPages: 0,
    totalElements: 0,
    userLoader: false,
    fileLoader: false,
    switchLoader: false
  }),

  actions: {
    getAllTemplates({ page = this.page, size = this.size, search = null }) {
      this.userLoader = true
      const core = useCore()

      ApiGetAllTemplates(page, size, search)
        .then(({ data }) => {
          this.templates = data.content
          this.page = data.pageable.pageNumber
          this.totalPages = data.totalPages
          this.totalElements = data.totalElements
        })
        .catch((getTemplateErr) => {
          core.switchStatus(getTemplateErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    operatorAssign(templateId, payload) {
      this.switchLoader = true
      const { switchStatus, setToast } = useCore()

      return ApiOperatorAssign(templateId, payload)
        .then((response) => {
          setToast({
            type: 'success',
            locale: `ContractsView.assign_operators`
          })
          return response
        })
        .catch((errAssignOperator) => {
          switchStatus(errAssignOperator)
          throw errAssignOperator
        })
        .finally(() => {
          this.switchLoader = false
        })
    },

    createTemplate(modalKey, form) {
      this.userLoader = true
      const { close } = useModal()
      const { switchStatus, setToast } = useCore()

      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('file', form.file)

      ApiCreateTemplate(formData)
        .then(() => {
          close(modalKey)
          this.getAllTemplates({})
          setToast({
            type: 'success',
            locale: `TemplatesView.created`
          })
        })
        .catch((createTemplateError) => {
          switchStatus(createTemplateError)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    viewTemplate(templateId) {
      this.fileLoader = true
      const core = useCore()

      ApiViewTemplate(templateId)
        .then((response) => {
          this.mimeType =
            response.headers['content-type'] || 'application/octet-stream'
          const blob = new Blob([response.data], { type: this.mimeType })
          this.fileUrl = URL.createObjectURL(blob)
          this.modalOpen = true
        })
        .catch((err) => {
          core.switchStatus(err)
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
    },

    closeModal() {
      if (this.fileUrl) URL.revokeObjectURL(this.fileUrl)
      this.modalOpen = false
      this.fileUrl = null
    },

    editTemplate(id, form, modalKey) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      const { close } = useModal()

      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('file', form.file)

      ApiEditTemplate(id, formData)
        .then(() => {
          close(modalKey)
          const index = this.templates.findIndex((item) => item.id === id)
          if (index !== -1) {
            this.templates[index] = {
              ...this.templates[index],
              title: formData.title,
              file: formData.file
            }
          }

          this.getAllTemplates({})
          setToast({
            type: 'success',
            locale: `TemplatesView.edited`
          })
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    deleteTemplate(id) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()

      ApiDeleteTemplate(id)
        .then(() => {
          const delTemplate = this.templates.findIndex((item) => item.id === id)
          this.templates.splice(delTemplate, 1)
          setToast({
            type: 'success',
            locale: `TemplatesView.deleted`
          })
        })
        .catch((delTemplateErr) => {
          switchStatus(delTemplateErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    getOperatorPermission() {
      const { switchStatus, setToast } = useCore()
      ApiGetOperatorPermission()
        .then(({ data }) => {
        this.permission = data.assigned
        })
        .catch((err) => {
          switchStatus(err)
        })
    }
  }
})

export default useTemplates
