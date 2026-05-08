import { defineStore, storeToRefs } from 'pinia'
import {
  ApiGetMe,
  ApiGetAllUser,
  ApiGetOneUser,
  ApiGivePermission,
  ApiChangeRoleUser,
  ApiChangeStatusUser,
  ApiEditUser,
  ApiCreateUser,
  ApiDeleteUser,
  ApiGetAllOperators
} from '@/api/user.api.js'
import useCore from '@/store/core.pinia.js'
import useModal from '@/composables/useModal.js'
import {
  ApiEditPasswordUser,
  ApiGetContractsAssignOperatorPermissions,
  ApiGetOperatorPermissions
} from '../api/user.api'
const { close } = useModal()

const useUser = defineStore('user', {
  state: () => ({
    users: {
      content: [],
      page: 0,
      size: 0,
      totalElements: 0,
      totalPages: 0
    },
    user: {},
    userLoaded: false,
    operators: [],
    operatorsPermissions: [],
    operatorContractPermission: [],
    selectedOperators: [6],
    userForm: {
      fullName: null,
      lastName: null,
      username: null,
      password: null
    },
    userLoader: false,
    userMe: true
  }),
  actions: {
    getUserMe() {
      const coreStore = useCore()
      this.userMe = true

      return ApiGetMe()
        .then(({ data }) => {
          this.user = data
          this.userLoaded = true
          return data.role
        })
        .catch((error) => {
          coreStore.switchStatus(error)
          throw error
        })
        .finally(() => {
          this.userMe = false
        })
    },

    getAllUsers({
      page = this.page,
      size = this.size,
      fullName,
      status = null,
      role = null
    }) {
      this.userLoader = true
      const core = useCore()

      ApiGetAllUser(page, size, fullName, status, role)
        .then(({ data }) => {
          this.users.content = data.content
          this.users.page = data.pageable.pageNumber
          this.users.totalElements = data.totalElements
          this.users.totalPages = data.totalPages
        })
        .catch((error) => {
          core.switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    getAllOperators() {
      this.userLoader = true
      const core = useCore()

      ApiGetAllOperators()
        .then(({ data }) => {
          this.operators = data
        })
        .catch((error) => {
          core.switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    getOneUser(id) {
      this.userLoader = true
      const { switchStatus } = useCore()

      ApiGetOneUser(id)
        .then(({ data }) => {
          this.userForm = {
            fullName: data.fullName,
            lastName: data.lastName,
            username: data.username,
            password: null
          }
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    givePermissionUser(form) {},

    createUser(modalKey) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()

      ApiCreateUser(this.userForm)
        .then(({ data }) => {
          close(modalKey)
          this.users.content.push(data)
          setToast({
            type: 'success',
            locale: `UserView.created`
          })

          this.getAllUsers({})
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    editUser(userId, modalKey) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      const form = this.userForm
      ApiEditUser(userId, form)
        .then(({ data }) => {
          this.userForm = {}
          close(modalKey)
          this.findAndUpdate(userId, data)
          this.getAllUsers({})
          setToast({
            type: 'success',
            locale: `UserView.edited`
          })
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    editPasswordUser(
      id = null,
      { newPassword = null, confirmPassword = null }
    ) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      const userId = id || this.user?.id

      return ApiEditPasswordUser(userId, newPassword, confirmPassword)
        .then(() => {
          setToast({ type: 'success', locale: `UserView.edited` })
        })
        .catch((errorPatchPassword) => {
          switchStatus(errorPatchPassword)
          throw errorPatchPassword
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    deleteUser(userId) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      ApiDeleteUser(userId)
        .then(() => {
          this.findAndDelete(userId)
          setToast({
            type: 'success',
            locale: `UserView.deleted`
          })
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    findAndUpdate(id, data) {
      const elIndex = this.users.content.findIndex((item) => item.id === id)

      this.users?.content.splice(elIndex, 1, data)
    },
    findAndDelete(id) {
      const elIndex = this.users?.content.findIndex((item) => item.id === id)

      this.users?.content.splice(elIndex, 1)
    },

    changeStatus(id, status) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()

      ApiChangeStatusUser(id, { status })
        .then(() => {
          const userIndex = this.users.content.findIndex(
            (user) => user.id === id
          )
          if (userIndex !== -1) {
            this.users.content[userIndex].status = status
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
    },

    changeRole(id, role) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      ApiChangeRoleUser(id, { role })
        .then(() => {
          const userList = this.user?.content
          if (userList) {
            const patchRole = userList.findIndex(
              (userRole) => userRole.id === id
            )
            if (patchRole !== -1) {
              userList[patchRole].role = role
            }
          }
          this.getAllUsers({})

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

    getOperatorPermission() {
      const { switchStatus } = useCore()

      ApiGetOperatorPermissions()
        .then(({ data }) => {
          this.operatorsPermissions = data.assigned
        })
        .catch((errorGetPermiss) => {
          switchStatus(errorGetPermiss)
        })
    },

    getOperatorContractPermissions() {
      const { switchStatus } = useCore()

      ApiGetContractsAssignOperatorPermissions()
        .then(({ data }) => {
          this.operatorContractPermission = data.assigned
        })
        .catch((errorGetPermiss) => {
          switchStatus(errorGetPermiss)
        })
    }
  }
})

export default useUser
