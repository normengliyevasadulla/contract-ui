<script setup>
import { defineProps } from 'vue'
import { useI18n } from 'vue-i18n'
import useModal from '@/composables/useModal.js'
import useContracts from '@/store/contracts.pinia'

const props = defineProps({
    modalKey: Number,
    contractId: Number
});

const { close } = useModal()
const { t } = useI18n()
const contractsStore = useContracts()

function closeForm() {
    close(props.modalKey);
}

const submitEdit = () => {
    const payload = {
        values: contractsStore.contractValues.map(item => ({
            contractValueId: item.contractValueId,
            templateKeyId: item.templateKeyId,
            value: item.value
        }))
    }

    contractsStore.editContract(props.contractId, payload)
    close(props.modalKey);
}
</script>

<template>
    <a-spin :spinning="contractsStore.userLoader">
        <div class="contract-modal-wrapper">
            <a-form layout="vertical" class="form-wrapper">
                <div class="form-scroll-area">
                    <a-form-item v-for="item in contractsStore.contractValues" :key="item.templateKeyId"
                        :label="item.keyName"
                        :rules="item.enabled ? [{ required: true, message: `${item.keyName} majburiy` }] : []">
                        <a-input size="large" class="w-[240px]" v-model:value="item.value" :placeholder="item.keyName" />
                    </a-form-item>
                </div>

                <div class="modal-buttons">
                    <a-button @click="closeForm" size="large">{{ t('CLOSE') }}</a-button>
                    <a-button class="shadow-none" type="primary" size="large" @click="submitEdit">
                        {{ t('SAVE') }}
                    </a-button>
                </div>
            </a-form>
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

.modal-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 8px;
}


@media (max-width: 768px) {
    .form-scroll-area {
        max-height: calc(100vh - 280px);
    }
}
</style>