<script setup>
import { onMounted, watch } from 'vue';
import useQueryParams from '@/composables/useQueryParams.js'
import OrganizationTableComponent from './components/OrganizationTableComponent.vue';
import useOrganizations from '@/store/organizations.pinia';
import PageHeaderComponent from '@/components/PageHeaderComponent.vue'
import OrganizationFilterComponent from './components/OrganizationFilterComponent.vue';
import { useRoute } from 'vue-router'

const organizationStore = useOrganizations()
const route = useRoute()
const { getQueries } = useQueryParams()

watch(() => route.query,() => {
  if (!route.query.size) return
    organizationStore.getAllOrganizations({
      page: route.query.page ? +route.query.page - 1 : 0,
      size: route.query.size ? +route.query.size : 10,
      address: getQueries().address || undefined,
      name: getQueries().name || undefined,
    })
  },
  { immediate: true }
)

</script>

<template>
  <page-header-component style="margin-top: 5px;">
    <template #actions>
      <organization-filter-component />
    </template>
  </page-header-component>

  <organization-table-component />
</template>