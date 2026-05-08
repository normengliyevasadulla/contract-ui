<script setup>
import { organizationColumns } from '@/constants/table.js'
import { useI18n } from 'vue-i18n'
import { shallowRef } from 'vue'
import EmptyComponent from '@/components/EmptyComponent.vue'
import useOrganizations from '@/store/organizations.pinia'
import OrganizationFormComponent from './organization-form/OrganizationFormComponent.vue'
import useModal from '@/composables/useModal.js'
import PaginationComponent from '@/components/PaginationComponent.vue'
import { router } from '@/routers'
import IconEdit from '@/components/icons/outline/IconEdit.vue'
import IconTrash from '@/components/icons/outline/IconTrash.vue'
import IconUsers from '@/components/icons/outline/IconUsers.vue'
import { useRouter } from 'vue-router'

const routerPage = useRouter()
const { open } = useModal()
const { t } = useI18n()
const organizationStore = useOrganizations()
const columns = organizationColumns()

function handleEdit(row) {
  open({
    title: t('OrganizationView.edit'),
    closable: true,
    width: '600px',
    component: shallowRef(OrganizationFormComponent),
    props: {
      organization: row
    }
  })
}

function handleDelete(id) {
  organizationStore.deleteOrganization(id)
}

function handleUsers(id) {
  router.push({
    path: "/dashboard/organizations/users",
    query: { users: id }
  })
}
</script>

<template>
  <a-table :loading="organizationStore.userLoader" bordered :columns="columns"
    :data-source="organizationStore.organization" row-key="id" :pagination="false">
    <template #emptyText>
      <empty-component />
    </template>

    <template #bodyCell="{ column, record, index }">
      <template v-if="column.dataIndex === 'index'">
        {{ (index + 1) + organizationStore.page * organizationStore.size }}
      </template>

      <template v-if="column.dataIndex === 'name'">
        <span>{{ record?.name }}</span>
      </template>

      <template v-if="column.dataIndex === 'actions'">
        <div class="flex justify-center items-center gap-2">
          <a-button size="small" @click="handleEdit(record)"><icon-edit /></a-button>
          <a-button size="small" @click="handleUsers(record.id)"><icon-users /></a-button>
          <a-popconfirm :title="t('SURE_DELETE')" :ok-text="t('DELETE')" :cancel-text="t('CANCEL')"
            @confirm="handleDelete(record.id)">
            <a-button size="small" danger><icon-trash /></a-button>
          </a-popconfirm>
        </div>
      </template>
    </template>
  </a-table>
  <pagination-component :total="organizationStore.totalElements" />
</template>