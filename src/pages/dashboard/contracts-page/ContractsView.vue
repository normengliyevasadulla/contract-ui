<script setup>
import ContractsTableComponent from './components/ContractsTableComponent.vue';
import PageHeaderComponent from '@/components/PageHeaderComponent.vue'
import { ref, watch } from 'vue';
import ContractsFilterComponent from './components/ContractsFilterComponent.vue';
import useContracts from '@/store/contracts.pinia';
import { useRoute } from 'vue-router';
import useQueryParams from '@/composables/useQueryParams.js'
import useOperators from '@/store/get.operators.pinia';

const operatorsStore = useOperators()
const { getQueries } = useQueryParams()
const route = useRoute()
const contractsStore = useContracts()

watch(() => route.query, () => {
    if (!route.query.size) return
    contractsStore.getAllContracts({
        page: route.query.page ? +route.query.page - 1 : 0,
        size: +route.query.size,
        title: getQueries().title || undefined,
    })
}, { immediate: true })

</script>

<template>
    <page-header-component style="margin-top: 5px;">
        <template #actions>
            <contracts-filter-component />
        </template>
    </page-header-component>

    <contracts-table-component />
</template>