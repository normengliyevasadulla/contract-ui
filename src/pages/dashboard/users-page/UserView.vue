<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import useUser from '@/store/user.pinia.js'
import UserFiltersComponent from './components/UserFiltersComponent.vue'
import UserTableComponent from './components/UserTableComponent.vue'
import PageHeaderComponent from '@/components/PageHeaderComponent.vue'

const route = useRoute()

watch(
  route,
  () => {
    if (!route.query.size) return
    useUser().getAllUsers({
      page: route?.query.page ? +route.query.page - 1 : 0,
      size: route?.query.size,
      fullName: route?.query.fullName,
      role: route?.query?.role || null,
      status: route?.query?.status || null
    })
  },
  { immediate: true }
)
</script>

<template>
  <page-header-component>
    <template #actions>
      <user-filters-component />
    </template>
  </page-header-component>

  <user-table-component />
</template>
