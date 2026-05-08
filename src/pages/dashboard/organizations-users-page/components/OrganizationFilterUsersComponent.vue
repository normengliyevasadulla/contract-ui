<script setup>
import { ref, shallowRef } from 'vue';
import { useI18n } from 'vue-i18n';
import { debounce } from '@/utils/helpers/index.js'
import useModal from '@/composables/useModal.js'
import useQueryParams from '@/composables/useQueryParams.js'
import OrganizationCreateUserComponent from './create-user-form/OrganizationCreateUserComponent.vue';
import useUIStore from '@/store/elements.size.pinia'

const responsive = useUIStore()
responsive.initResizeListener()
const { open } = useModal()
const { setQueries, getQueries } = useQueryParams()
const { t } = useI18n()

const searchUsers = ref(getQueries().searchname)
const statusValue = ref(getQueries().status)

const searchOrganizationUsers = debounce((e) => {
    const value = e.target?.value
    setQueries({
        page: 1,
        searchname: value?.trim() || undefined
    }, { saveHistory: false })
}, 500)

function createUser() {
    open({
        title: t('UserView.create'),
        closable: true,
        width: '600px',
        component: shallowRef(OrganizationCreateUserComponent),
    })
}

function onStatusChange(value) {
    setQueries({
        status: value || undefined
    })
}
</script>

<template>
    <a-space>
        <a-input v-model:value="searchUsers" :size="responsive.size" style="width: 180px;" allow-clear
            :placeholder="t('SEARCH')" @input="searchOrganizationUsers" />

        <a-select @change="onStatusChange" v-model:value="statusValue" allow-clear :size="responsive.size"
            style="width: 180px;" placeholder="Holatni tanlang">
            <a-select-option value="ACTIVE">{{ t('ACTIVE') }}</a-select-option>
            <a-select-option value="INACTIVE">{{ t('IN_ACTIVE') }}</a-select-option>
        </a-select>

        <a-button class="shadow-none" @click="createUser" :size="responsive.size" type="primary">
            <template #icon>
                <icon-plus />
            </template>
            {{ t('UserView.create') }}
        </a-button>
    </a-space>
</template>