<script setup>
import TemplateTableComponent from './components/TemplateTableComponent.vue';
import TemplateFilterComponent from './components/TemplateFilterComponent.vue';
import PageHeaderComponent from '@/components/PageHeaderComponent.vue'
import useTemplates from '@/store/templates.pinia';
import { watch } from 'vue';
import useQueryParams from '@/composables/useQueryParams.js'
import { useRoute } from 'vue-router';
import useUser from '@/store/user.pinia';
import { storeToRefs } from 'pinia';

const userStore = useUser()
const { userLoaded } = storeToRefs(userStore)
const route = useRoute()
const templatesStore = useTemplates()
const { getQueries } = useQueryParams()

watch(
    () => [route.query, userLoaded.value],
    () => {
        if (!userLoaded.value) return
        if (!route.query.size) return

        templatesStore.getAllTemplates({
            page: route.query.page ? +route.query.page - 1 : 0,
            size: route.query.size || undefined,
            search: getQueries().search || undefined
        })
    },
    { immediate: true }
)
</script>

<template>
    <page-header-component style="margin-top: 5px;">
        <template #actions>
            <Template-filter-component />
        </template>
    </page-header-component>

    <Template-table-component />
</template>