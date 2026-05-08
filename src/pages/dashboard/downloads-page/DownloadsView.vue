<script setup>
import PageHeaderComponent from '@/components/PageHeaderComponent.vue'
import DownloadsTableComponent from './components/DownloadsTableComponent.vue';
import DownloadsFilterComponent from './components/DownloadsFilterComponent.vue';
import { watch } from 'vue';
import useDownload from '@/store/downloads.pinia';
import { useRoute } from 'vue-router';
import useQueryParams from '@/composables/useQueryParams.js'

const route = useRoute()
const { getQueries } = useQueryParams()
const downloadStore = useDownload()

watch(() => route.query, () => {
    if (!route.query.size) return
    downloadStore.getGenerated({
        page: route.query.page ? +route.query.page - 1 : 0,
        size: route.query.size ? +route.query.size : 10,
        status: getQueries().status || null,
        format: getQueries().format || null
    })
}, { immediate: true })
</script>

<template>
    <page-header-component style="margin-top: 5px;">
        <template #actions>
            <downloads-filter-component />
        </template>
    </page-header-component>

    <downloads-table-component />
</template>