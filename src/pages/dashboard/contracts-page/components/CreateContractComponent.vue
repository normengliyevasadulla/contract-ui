<script setup>
import useContractKeys from '@/store/contracts.keys.pinia'
import { ref, defineProps, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import useValidation from '@/composables/validations.js'
import useModal from '@/composables/useModal.js'
import { storeToRefs } from 'pinia'
import useContracts from '@/store/contracts.pinia'
import useUser from '@/store/user.pinia'
import useQueryParams from '@/composables/useQueryParams'
import { debounce } from '@/utils/helpers/index.js'
import useTemplates from '@/store/templates.pinia'

const props = defineProps({
  modalKey: Number,
});

const templatesStore = useTemplates()
const { templates } = storeToRefs(templatesStore)
const { requiredField } = useValidation()
const { close } = useModal()
const { t } = useI18n()
const keysStore = useContractKeys()
const contractsStore = useContracts()
const userStore = useUser()
const { setQueries, getQueries } = useQueryParams()

const inputValues = ref({})

const isFormValid = computed(() => {
  return keysStore.contractKeys
    .filter(item => item.enabled)
    .every(item => {
      const key = cleanKey(item.keyName)
      const value = inputValues.value[key]
      return value && value.trim() !== ''
    })
})

function cleanKey(key) {
  return key.replace(/[{}]/g, '')
}

function closeForm() {
  keysStore.contractKeys = []
  close(props.modalKey);
}

function getKeys(id) {
  keysStore.getContractKeys(id)
}

function handleChange(id) {
  if (!id) {
    keysStore.contractKeys = []
    return
  }

  getKeys(id)
}

async function createContract() {
  await keysStore.createContractWithValues(inputValues.value, props.modalKey)
  await contractsStore.getAllContracts({})
  keysStore.contractKeys = []
  if (userStore.user.role === 'OPERATOR') contractsStore.getOperatorPermission()
}

onMounted(() => {
  templatesStore.getAllTemplates({})
  templatesStore.getOperatorPermission()
})

const operatorPermissions = computed(() => {
  const perms = {}
  if (!templatesStore.permission || !Array.isArray(templatesStore.permission)) return perms

  templatesStore.permission.forEach(item => {
    if (item && item.templateId) {
      perms[item.templateId] = item.permissions || {}
    }
  })

  return perms
})

const filteredTemplates = computed(() => {
  if (userStore.user.role !== 'OPERATOR') {
    return templates.value
  }

  return templates.value.filter(t => operatorPermissions.value[t.id]?.CREATE)
})

const searchTemplate = debounce((e) => {
  const searchTemplateValue = e.target?.value

  templatesStore.getAllTemplates({ search: searchTemplateValue?.trim() || undefined })
}, 600)
</script>

<template>
  <a-spin :spinning="keysStore.userLoader">
    <a-select @input="searchTemplate" :filterOption="false" show-search :dropdownAlign="{ points: ['tr', 'br'] }"
      :getPopupContainer="trigger => trigger.parentNode" @change="handleChange" allow-clear
      :placeholder="t('ContractsView.templatesSelect')" size="large" class="w-full"
      :options="filteredTemplates.map(item => ({ label: item.title, value: item.id }))" />
    <div class="contract-modal-wrapper !mt-[25px]">
      <template v-if="keysStore.contractKeys.length">
        <a-form layout="vertical" :model="inputValues" class="form-wrapper">
          <div class="form-scroll-area">
            <a-form-item v-for="item in keysStore.contractKeys" :name="cleanKey(item.keyName)" :key="item.templateKeyId"
              :label="item.keyName" :rules="item.enabled ? [requiredField] : []">
              <a-input size="large" class="w-[240px]" v-model:value="inputValues[cleanKey(item.keyName)]"
                :placeholder="item.keyName" />
            </a-form-item>
          </div>
          <div class="modal-buttons">
            <a-button @click="closeForm" size="large">{{ t('CLOSE') }}</a-button>
            <a-button :disabled="!isFormValid" class="shadow-none" type="primary" size="large" @click="createContract">
              {{ t('SAVE') }}
            </a-button>
          </div>
        </a-form>
      </template>
    </div>
  </a-spin>
</template>

<style scoped>
.contract-modal-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-height: 60vh;
}

.form-wrapper {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}

.form-scroll-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  min-height: 0;
  overflow-y: auto;
  padding-right: 8px;
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .form-scroll-area {
    max-height: calc(100vh - 280px);
  }
}
</style>
