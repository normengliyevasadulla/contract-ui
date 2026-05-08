import { defineStore } from "pinia";
import {ApiGetAllOrganizations, ApiCreateOrganization, ApiEditOrganization, ApiDeleteOrganization } from '@/api/organizations.api.js'
import useCore from '@/store/core.pinia.js'
import useModal from '@/composables/useModal.js'

const useOrganizations = defineStore('organization', {
    state: () => ({
        organization: [],
        address: [],
        page: 0,
        size: 0,
        totalPages: 0,
        totalElements: 0,
        userLoader: false,
    }),

    actions: {
     getAllOrganizations({
      page = this.page,
      size = this.size,
      name = null,
      address = null
    }) {
      this.page = page
      this.size = size 
      this.userLoader = true
      const core = useCore()

      ApiGetAllOrganizations(page,size,name,address)
         .then(({data}) => {
          this.organization = data.content
          this.page = data.pageable.pageNumber
          this.totalPages = data.totalPages
          this.totalElements = data.totalElements
         })
         .catch((error) => {
          core.switchStatus(error)
         })
         .finally(() => {
          this.userLoader = false
         })
      },

      createOrganization(modalKey, form) {
        const {close} = useModal()
        this.userLoader = true
        const {switchStatus, setToast } = useCore()

        ApiCreateOrganization(form)
        .then(({data}) => {
          close(modalKey)
          this.organization.push(data)
          setToast({
            type: 'success',
            locale: `OrganizationView.created`
          })
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
      },

      editOrganization(id,form, modalKey) {
        this.userLoader = true
        const {switchStatus, setToast} = useCore()
        const { close } = useModal()

       ApiEditOrganization(id, form)
          .then(() => {
            close(modalKey)
            const index = this.organization.findIndex(item => item.id === id)
            if (index !== -1) {
              this.organization[index] = { ...this.organization[index], ...form }
            }
            setToast({
              type: 'success',
              locale: `OrganizationView.updated`
            })
          })
            .catch((error) => {
              switchStatus(error)
          })
            .finally(() => {
              this.userLoader = false
          })
      },

      deleteOrganization(id) {
        this.userLoader = true
        const {switchStatus, setToast} = useCore()
        ApiDeleteOrganization(id)
           .then(() => {
            const delOrg = this.organization.findIndex(item => item.id === id)
            this.organization.splice(delOrg, 1)
            setToast({
              type: 'success',
              locale: `OrganizationView.deleted`
            })
           })
           .catch((errorDel) => {
            switchStatus(errorDel)
           })
           .finally(() => {
            this.userLoader = false
           })
      },
    }
})

export default useOrganizations