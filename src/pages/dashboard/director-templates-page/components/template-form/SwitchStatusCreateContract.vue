<script setup>
import useContractKeys from '@/store/contracts.keys.pinia';
import { defineProps } from 'vue';
import { useI18n } from 'vue-i18n';
import EmptyComponent from '@/components/EmptyComponent.vue'

const props = defineProps({
  modalKey: Number,
});

const { t } = useI18n()
const contractkeysStore = useContractKeys()

function handleSwitchChange(val, keys) {
  keys.enabled = val
  contractkeysStore.submitOneSwitchStatus({
    templateKeyId: keys.id, 
    enabled: val
  })
}
</script>
<template>
  <a-spin v-if="contractkeysStore.contractKeys.length" :spinning="contractkeysStore.userLoader">
    <div class="contract-modal-wrapper">
      <div class="form-scroll-area">
        <a-space direction="vertical" :size="16" style="width: 100%">
          <a-row v-for="keys in contractkeysStore.contractKeys" :key="keys.templateKeyId" align="middle"
            justify="space-between">
            <a-col :span="12">
              <a-typography-text style="font-size: 16px; font-weight: 500;">
                {{ keys.keyName }}
              </a-typography-text>
            </a-col>
            <a-col>
              <a-switch v-model:checked="keys.enabled" :checked-children="t('ContractsView.switchTrue')"
                :un-checked-children="t('ContractsView.switchFalse')"
                @change="(val) => handleSwitchChange(val, keys)" />
            </a-col>
          </a-row>
        </a-space>
      </div>
    </div>
  </a-spin>
  <template v-else>
    <empty-component />
  </template>
</template>

<style scoped>
.contract-modal-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.form-scroll-area {
  flex: 1;
  overflow-y: auto;
  max-height: 500px;
  padding-right: 8px;
  margin-bottom: 16px;
}

.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

@media (max-width: 768px) {
  .form-scroll-area {
    max-height: calc(100vh - 280px);
  }
}
</style>
