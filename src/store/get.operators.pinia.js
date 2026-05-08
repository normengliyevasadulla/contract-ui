import { defineStore } from 'pinia'
import {
  ApiGetAllContractOperator,
  ApiGetAllOperator
} from '../api/contract.api'
import { ApiGetAssignContractsOperators } from '../api/contracts.api'
import useCore from '@/store/core.pinia.js'
import { ApiGetAssignTemplateOperators } from '../api/templates.api'

const useOperators = defineStore('operators', {
  state: () => ({
    operators: [],
    contractOperators: [],
    assignOperators: [],
    permissions: [],
    page: 0,
    size: 30,
    total: 0,
    userLoader: false
  }),

  actions: {
    async getOperators({
      page = this.page,
      size = this.size,
      append = false,
      search = null,
      templateId
    } = {}) {
      const { switchStatus } = useCore()
      this.userLoader = true
      try {
        const { data } = await ApiGetAllOperator(templateId, page, size, search)
        this.total = data.totalElements || 0
        this.page = page
        if (append) {
          this.operators = [...this.operators, ...data.content]
        } else {
          this.operators = data.content
        }
      } catch (err) {
        switchStatus(err)
      } finally {
        this.userLoader = false
      }
    },

    async getContractOperators({
      page = this.page,
      size = this.size,
      append = false,
      search = null,
      contractId
    } = {}) {
      const { switchStatus } = useCore()
      this.userLoader = true
      try {
        const { data } = await ApiGetAllContractOperator(
          contractId,
          page,
          size,
          search
        )
        this.total = data.totalElements || 0
        this.page = page
        if (append) {
          this.contractOperators = [...this.contractOperators, ...data.content]
        } else {
          this.contractOperators = data.content
        }
      } catch (err) {
        switchStatus(err)
      } finally {
        this.userLoader = false
      }
    },

    async getAssignContractsOperators(id) {
      const { switchStatus } = useCore()
      try {
        const { data } = await ApiGetAssignContractsOperators(id)
        this.assignOperators = data
        this.permissions = data.permissions
        return data
      } catch (err) {
        switchStatus(err)
        return []
      }
    },

    async getAssignTemplateOperators(id) {
      const { switchStatus } = useCore()
      try {
        const { data } = await ApiGetAssignTemplateOperators(id)
        this.assignOperators = data
        this.permissions = data.permissions
        return data
      } catch (err) {
        switchStatus(err)
        return []
      }
    }
  }
})

export default useOperators
