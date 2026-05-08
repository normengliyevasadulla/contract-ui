import { defineStore } from 'pinia'
import useCore from '@/store/core.pinia.js'
import useModal from '@/composables/useModal.js'
import {
  ApiDeleteContract,
  ApiGetAllContracts,
  ApiGetContractValues
} from '@/api/contracts.api'
import { ApiGetGenerate, ApiOperatorAssign } from '../api/contract.api'
import {
  ApiEditContracts,
  ApiGetOperatorPermission
} from '../api/contracts.api'

const useContracts = defineStore('contracts', {
  state: () => ({
    contracts: [],
    selectedContracts: [],
    selectedRowKeys: [],
    operators: [],
    contractValues: [],
    permission: [],
    page: 0,
    size: 0,
    totalPages: 0,
    totalElements: 0,
    userLoader: false
  }),

  actions: {
    getAllContracts({
      page = this.page,
      size = this.size,
      title = null,
      search = null
    }) {
      const { switchStatus } = useCore()
      this.userLoader = true

      ApiGetAllContracts(page, size, title, search)
        .then(({ data }) => {
          this.contracts = data.content
          this.page = data.pageable.pageNumber
          this.totalPages = data.totalPages
          this.totalElements = data.totalElements
        })
        .catch((getContractsErr) => {
          switchStatus(getContractsErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    setSelectedRowKeys(keys) {
      this.selectedRowKeys = keys
    },

    setSelectedContracts(rows) {
      this.selectedContracts = rows
    },

    generate(contractIds, format) {
      const { switchStatus, setToast } = useCore()
      this.userLoader = true
      const body = {
        contractIds,
        format
      }
      ApiGetGenerate(body)
        .then(() => {
          setToast({
            type: 'success',
            locale: `ContractsView.generated`
          })
        })
        .catch((generateErr) => {
          switchStatus(generateErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    operatorAssign(contractId, payload) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()

      return ApiOperatorAssign(contractId, payload)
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
          this.userLoader = false
        })
    },

    deleteContract(id) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()

      ApiDeleteContract(id)
        .then(() => {
          const deleteContract = this.contracts.findIndex(
            (item) => item.id === id
          )
          this.contracts.splice(deleteContract, 1)
          setToast({
            type: 'success',
            locale: `TemplatesView.deleted`
          })
        })
        .catch((deleteContractErr) => {
          switchStatus(deleteContractErr)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    getEditContracValues(id) {
      this.userLoader = true
      const { switchStatus } = useCore()

      ApiGetContractValues(id)
        .then(({ data }) => {
          this.contractValues = (data || []).map((item) => ({
            templateKeyId: item.templateKeyId,
            contractValueId: item.contractValueId,
            keyName: item.keyName,
            value: item.value,
            enabled: item.enabled ?? true
          }))
        })
        .catch((editerr) => {
          switchStatus(editerr)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    editContract(id, newContract) {
      this.userLoader = true
      const { switchStatus, setToast } = useCore()
      const { close } = useModal()

      ApiEditContracts(id, newContract)
        .then(() => {
          close(id)
          setToast({
            type: 'success',
            locale: 'ContractsView.updated'
          })
        })
        .catch((editError) => {
          switchStatus(editError)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    getOperatorPermission() {
      const { switchStatus } = useCore()
      this.userLoader = true

      return ApiGetOperatorPermission()
        .then(({ data }) => {
          this.permission = Array.isArray(data?.assigned) ? data.assigned : []
        })
        .catch((err) => {
          switchStatus(err)
        })
        .finally(() => {
          this.userLoader = false
        })
    }
  }
})

export default useContracts
