<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router';
import useQueryParams from '@/composables/useQueryParams.js'
import useOrganizationsUsers from '@/store/organizations.users.pinia'
import OrganizationsTableUsersComponent from './components/OrganizationsTableUsersComponent.vue';
import PageHeaderComponent from '@/components/PageHeaderComponent.vue'
import OrganizationFilterUsersComponent from './components/OrganizationFilterUsersComponent.vue';

const { getQueries } = useQueryParams()
const route = useRoute()
const usersStore = useOrganizationsUsers()

watch(
  () => route.query,
  () => {
    if (!route.query.size) return
    const queries = getQueries()
    const id = queries.users
    const page = route.query.page ? +route.query.page - 1 : 0
    const size = route.query.size ? +route.query.size : 10
    const status = queries.status || null
    const fullName = queries.searchname

    if (id) {
      usersStore.getOrganizationUser({ id, page, size, status, fullName })
    }
  },
  { immediate: true }
)
</script>

<template>
  <page-header-component :back="{ name: 'OrganizationView' }">
    <template #actions>
      <organization-filter-users-component />
    </template>
  </page-header-component>
  <organizations-table-users-component />
</template>