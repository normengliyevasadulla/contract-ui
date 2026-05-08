<script setup>
import { useI18n } from 'vue-i18n';
import { debounce } from '@/utils/helpers/index.js'
import { shallowRef, ref } from 'vue';
import useQueryParams from '@/composables/useQueryParams.js'
import IconPlus from '@/components/icons/solid/IconPlus.vue'
import OrganizationFormComponent from './organization-form/OrganizationFormComponent.vue';
import useModal from '@/composables/useModal.js'
import useUIStore from '@/store/elements.size.pinia'

const responsive = useUIStore()
responsive.initResizeListener()
const { t } = useI18n()
const { open } = useModal()
const { setQueries, getQueries } = useQueryParams()

const searchValue = ref(getQueries().name)

const searchOrganization = debounce((e) => {
    const value = e.target?.value
    setQueries({
        page: 1,
        name: value?.trim() || undefined
    }, { saveHistory: false })
}, 500)

function createOrganization() {
    open({
        title: t('OrganizationView.create'),
        closable: true,
        width: '600px',
        component: shallowRef(OrganizationFormComponent),
    })
}
</script>

<template>
    <a-space>
        <a-input v-model:value="searchValue" :size="responsive.size" style="width: 180px;" allow-clear
            :placeholder="t('SEARCH')" @input="searchOrganization" />

        <a-button class="shadow-none" @click="createOrganization" :size="responsive.size" type="primary">
            <template #icon>
                <icon-plus />
            </template>
            {{ t('OrganizationView.create') }}
        </a-button>
    </a-space>
</template>