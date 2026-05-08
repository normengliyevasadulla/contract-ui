import { defineStore } from 'pinia'
import {
  ApiOrganizationUsers,
  ApiCreateOrganizationUser,
  ApiEditOrganizationUser,
  ApiDeleteOrganizationUser,
  ApiPatchRoleOrganizationUser,
  ApiPatchStatusOrganizationUser
} from '@/api/organizations.users.api.js'
import useCore from '@/store/core.pinia.js'
import useModal from '@/composables/useModal.js'

const useOrganizationsUsers = defineStore('users', {
  state: () => ({
    organizationUsers: [],
    page: 0,
    size: 0,
    totalPages: 0,
    totalElements: 0,
    userLoader: false
  }),

  actions: {
    getOrganizationUser({
      id,
      page = this.page,
      size = this.size,
      status = null,
      fullName = null
    }) {
      this.page = page
      this.size = size
      this.userLoader = true
      const core = useCore()

      ApiOrganizationUsers(id, page, size, status, fullName)
        .then(({ data }) => {
          this.organizationUsers = data.content
          this.page = data.pageable.pageNumber
          this.totalPages = data.totalPages
          this.totalElements = data.totalElements
        })
        .catch((errGetUsers) => {
          core.switchStatus(errGetUsers)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    createOrganizationUser(modalKey, form) {
      const { close } = useModal()
      this.userLoader = true
      const { switchStatus, setToast } = useCore()

      ApiCreateOrganizationUser(form)
        .then(({ data }) => {
          close(modalKey)
          this.organizationUsers.push(data)
          this.getOrganizationUser({ id: form.organisationId })
          setToast({
            type: 'success',
            locale: `UserView.created`
          })
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    editOrganizationUser(id, form, modalKey) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      const { close } = useModal()

      ApiEditOrganizationUser(id, form)
        .then(() => {
          close(modalKey)
          const index = this.organizationUsers.findIndex(
            (item) => item.id === id
          )
          if (index !== -1) {
            this.organizationUsers[index] = {
              ...this.organizationUsers[index],
              ...form
            }
          }
          setToast({
            type: 'success',
            locale: `UserView.updated`
          })
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    deleteOrganizationUser(id) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      ApiDeleteOrganizationUser(id)
        .then(() => {
          const delOrg = this.organizationUsers.findIndex(
            (item) => item.id === id
          )
          this.organizationUsers.splice(delOrg, 1)
          setToast({
            type: 'success',
            locale: `UserView.deleted`
          })
        })
        .catch((errorDel) => {
          switchStatus(errorDel)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    patchRole(id, role) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      ApiPatchRoleOrganizationUser(id, { role })
        .then(() => {
          const patchRole = this.organizationUsers.findIndex(
            (userRole) => userRole.id === id
          )
          if (patchRole !== -1) {
            this.organizationUsers[patchRole].role = role
          }
          setToast({
            type: 'success',
            locale: `UserView.edited`
          })
        })
        .catch((patchRoleError) => {
          switchStatus(patchRoleError)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    patchStatus(id, status) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()

      ApiPatchStatusOrganizationUser(id, { status })
        .then(() => {
          const userIndex = this.organizationUsers.findIndex(
            (user) => user.id === id
          )
          if (userIndex !== -1) {
            this.organizationUsers[userIndex].status = status
          }

          setToast({
            type: 'success',
            locale: `UserView.edited`
          })
        })
        .catch((patchStatusErr) => {
          switchStatus(patchStatusErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    }
  }
})

export default useOrganizationsUsers
