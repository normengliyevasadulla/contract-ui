<script setup>
import { useI18n } from 'vue-i18n';
import { ref, shallowRef } from 'vue';
import { debounce } from '@/utils/helpers/index.js'
import useQueryParams from '@/composables/useQueryParams.js'
import useModal from '@/composables/useModal.js'
import TemplateCreateComponent from './template-form/TemplateCreateComponent.vue';
import useUIStore from '@/store/elements.size.pinia'
import useUser from '@/store/user.pinia';
import { storeToRefs } from 'pinia';

const userStore = useUser()
const { user } = storeToRefs(userStore)
const responsive = useUIStore()
responsive.initResizeListener()
const { t } = useI18n()
const { open } = useModal()
const { setQueries, getQueries } = useQueryParams()

const searchUsers = ref(getQueries().title)

const searchTemplate = debounce((e) => {
    const value = e.target?.value
    setQueries({
        page: 1,
        search: value?.trim() || undefined
    }, { saveHistory: false })
}, 500)

function createTemplate() {
    open({
        title: t('TemplatesView.create'),
        closable: true,
        width: '400px',
        component: shallowRef(TemplateCreateComponent),
    })
}
</script>

<template>
    <a-space>
        <a-input style="width: 180px;" class="input" v-model:value="searchUsers" :size="responsive.size" allow-clear
            :placeholder="t('SEARCH')" @input="searchTemplate" />

        <a-button v-if="user.role !== 'OPERATOR'" class="create-btn  shadow-none" @click="createTemplate"
            :size="responsive.size" type="primary">
            <template #icon>
                <icon-plus />
            </template>
            {{ t('TemplatesView.create') }}
        </a-button>
    </a-space>
</template>

<style lang="scss" scoped>
@media (max-width: 490px) {
    .filters-father {
        width: 100%;
    }

    .filters {
        margin-top: 10px;
        width: 100%;
    }

    .input {
        width: 100%;
    }

    .create-btn {
        width: 100%;
    }
}
</style>