<script setup>
import OrganizationContractsTableComponent from './components/OrganizationContractsTableComponent.vue';
import OrganizationContractsFilterComponent from './components/OrganizationContractsFilterComponent.vue';
import PageHeaderComponent from '@/components/PageHeaderComponent.vue'
import useQueryParams from '@/composables/useQueryParams.js'
import { watch } from 'vue';
import { useRoute } from 'vue-router';
import useOrganizationContracts from '@/store/organization.contracts.pinia';

const { getQueries } = useQueryParams()
const organizationContractsStore = useOrganizationContracts()
const route = useRoute()

watch(() => route.query, () => {
    organizationContractsStore.getOrganizationContracts({
        name: getQueries().name || undefined,
        page: route.query.page ? +route.query.page - 1 : 0,
        size: +route.query.size,
        title: getQueries().title || undefined
    })
}, { immediate: true })
</script>

<template>
    <page-header-component :back="{ name: 'OrganizationView' }">
        <template #actions>
            <organization-contracts-filter-component />
        </template>
    </page-header-component>
    <organization-contracts-table-component />
</template>
