<script setup>
import { useI18n } from 'vue-i18n';
import { debounce } from '@/utils/helpers/index.js'
import useQueryParams from '@/composables/useQueryParams.js'
import { computed, onMounted, ref } from 'vue';
import useOrganizations from '@/store/organizations.pinia';

const { setQueries, getQueries } = useQueryParams()
const { t } = useI18n()
const organizationStore = useOrganizations()

const searchUsers = ref(getQueries().title)

const searchContracts = debounce((e) => {
    const value = e.target?.value
    setQueries({
        page: 1,
        title: value?.trim() || undefined
    }, { saveHistory: false })
}, 500)


const organizationOptions = computed(() =>
    organizationStore.organization.map(org => ({ label: org.name, value: org.name }))
)

const changeS = (value) => {
    setQueries({
        page: 1,
        name: value
    }, { saveHistory: false })
}

onMounted(() => {
    organizationStore.getAllOrganizations({})
})
</script>

<template>
    <a-space>
        <a-input v-model:value="searchUsers" allow-clear @input="searchContracts" :placeholder="t('SEARCH')"
            size="large" style="width: 180px;" />

        <a-select :placeholder="t('OrganizationView.organization')" size="large" allow-clear @change="changeS"
            style="width: 220px;" :options="organizationOptions" />
    </a-space>
</template>