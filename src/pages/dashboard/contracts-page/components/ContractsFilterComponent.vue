<script setup>
import { computed, ref, shallowRef } from 'vue';
import { useI18n } from 'vue-i18n';
import useContracts from '@/store/contracts.pinia';
import { debounce } from '@/utils/helpers/index.js'
import useQueryParams from '@/composables/useQueryParams.js'
import useUser from '@/store/user.pinia.js'
import { storeToRefs } from 'pinia';
import useUIStore from '@/store/elements.size.pinia'
import CreateContractComponent from './CreateContractComponent.vue';
import useContractKeys from '@/store/contracts.keys.pinia';
import useModal from '@/composables/useModal';

const keyStore = useContractKeys()
const responsive = useUIStore()
const { open } = useModal()
responsive.initResizeListener()
const userStore = useUser()
const contractsStore = useContracts()
const { t } = useI18n()
const { setQueries, getQueries } = useQueryParams()
const { user } = storeToRefs(userStore)
const searchUsers = ref(getQueries().title)

const isOperator = computed(() => userStore.user.role === 'OPERATOR')

const isGenerateDisabled = computed(() => contractsStore.selectedContracts.length === 0)

const searchContracts = debounce((e) => {
    const value = e.target?.value
    setQueries({
        page: 1,
        title: value?.trim() || undefined
    }, { saveHistory: false })
}, 500)

const handleMenuClick = ({ key }) => {
    const contractIds = contractsStore.selectedContracts.map(item => item.id)
    contractsStore.generate(contractIds, key)

    contractsStore.setSelectedContracts([])
    contractsStore.setSelectedRowKeys([])
}

function handleCreateContract() {
    open({
        title: t('TemplatesView.createTemplate'),
        closable: true,
        width: '600px',
        height: '500px',
        component: shallowRef(CreateContractComponent),
    })
}
</script>

<template>
    <a-space>
        <a-input class="input" style="width: 180px;" v-model:value="searchUsers" :size="responsive.size" allow-clear
            :placeholder="t('SEARCH')" @input="searchContracts" />

        <a-dropdown trigger="click">
            <a-button class="create-btn shadow-none" :disabled="isGenerateDisabled" :size="responsive.size"
                type="primary">
                {{ t('ContractsView.generate') }}
            </a-button>
            <template #overlay>
                <a-menu @click="handleMenuClick">
                    <a-menu-item key="doc">DOCX</a-menu-item>
                    <a-menu-item key="pdf">PDF</a-menu-item>
                </a-menu>
            </template>
        </a-dropdown>

        <a-button :size="responsive.size" class="create-btn shadow-none w-[180px]" @click="handleCreateContract()"
            type="primary">{{
                t('TemplatesView.createTemplate') }}</a-button>
    </a-space>
</template>

<style lang="scss" scoped>
@media (max-width: 490px) {
    .input {
        width: 100%;
    }

    .create-btn {
        width: 100%;
    }
}
</style>