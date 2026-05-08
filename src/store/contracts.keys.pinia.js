import { defineStore } from 'pinia'
import {
  ApiGetContracts,
  ApiCreateContracts,
  ApiPutSwitchValue
} from '@/api/contract.api'
import useCore from '@/store/core.pinia.js'
import useModal from '@/composables/useModal.js'

const useContractKeys = defineStore('contractKeys', {
  state: () => ({
    contractKeys: [],
    templateId: null,
    userLoader: false
  }),

  actions: {
    getContractKeys(id) {
      this.userLoader = true
      this.templateId = id
      const core = useCore()

      ApiGetContracts(id)
        .then(({ data }) => {
          this.contractKeys = (data || []).map((item) => ({
            ...item,
            enabled: item.enabled ?? item.required ?? false
          }))
        })
        .catch((error) => {
          core.switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    createContractWithValues(inputValues, modalKey) {
      const { close } = useModal()
      this.userLoader = true
      const core = useCore()
      const { switchStatus, setToast } = core

      const operatorId = core.user?.id

      const values = this.contractKeys.map((item) => ({
        templateKeyId: item.id,
        value: inputValues[item.keyName.replace(/[{}]/g, '')] || '',
        enabled: item.enabled ?? false
      }))

      const payload = {
        operatorId,
        templateId: this.templateId,
        values
      }

      return ApiCreateContracts(payload)
        .then(() => {
          close(modalKey)
          setToast({
            type: 'success',
            locale: `ContractsView.created`
          })
        })
        .catch((error) => {
          switchStatus(error)
        })
        .finally(() => {
          this.userLoader = false
        })
    },

    async submitOneSwitchStatus({ templateKeyId, enabled }) {
      const { switchStatus, setToast } = useCore()
      try {
        await ApiPutSwitchValue({ templateKeyId, enabled })
        setToast({
          type: 'success',
          locale: `ContractsView.statusSave`
        })
      } catch (error) {
        switchStatus(error)
      }
    }
  }
})

export default useContractKeys
