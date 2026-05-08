<script setup>
import { organizationUserColumns } from '@/constants/table.js'
import EmptyComponent from '@/components/EmptyComponent.vue'
import PaginationComponent from '@/components/PaginationComponent.vue'
import useOrganizationsUsers from '@/store/organizations.users.pinia'
import useModal from '@/composables/useModal.js'
import OrganizationCreateUserComponent from './create-user-form/OrganizationCreateUserComponent.vue'
import { useI18n } from 'vue-i18n';
import { shallowRef } from 'vue';
import IconEdit from '@/components/icons/outline/IconEdit.vue'
import IconTrash from '@/components/icons/outline/IconTrash.vue'
import IconPassword from '../../../../components/icons/outline/IconPassword.vue'
import UserPasswordUpdateFormComponent from '../../users-page/components/form/UserPasswordUpdateFormComponent.vue'

const { t } = useI18n()
const { open } = useModal()
const organizationUserStore = useOrganizationsUsers()
const columnDirector = organizationUserColumns()

const rolesList = ['DIRECTOR', 'OPERATOR']

function handleEditUser(row) {
  open({
    title: t('UserView.edit'),
    closable: true,
    width: '600px',
    component: shallowRef(OrganizationCreateUserComponent),
    props: {
      organizationUsers: row
    }
  })
}

function handleEditPassword(id) {
  open({
    title: t('UserView.edit'),
    closable: true,
    width: '600px',
    component: shallowRef(UserPasswordUpdateFormComponent),
    props: {
      id
    }
  })
}

function handleDeleteUser(id) {
  organizationUserStore.deleteOrganizationUser(id)
}

function updateRoleHandler(id, role) {
  organizationUserStore.patchRole(id, role)
}

function updateStatusHandler(id, status) {
  const newStatus = status ? 'ACTIVE' : 'INACTIVE'
  organizationUserStore.patchStatus(id, newStatus)
}
</script>

<template>
  <a-table :loading="organizationUserStore.userLoader" bordered :columns="columnDirector"
    :data-source="organizationUserStore.organizationUsers" :pagination="false">
    <template #emptyText>
      <empty-component />
    </template>

    <template #bodyCell="{ column, record, index }">
      <template v-if="column.dataIndex === 'index'">
        {{ (index + 1) + organizationUserStore.page * organizationUserStore.size }}
      </template>

      <template v-if="column.dataIndex === 'name'">
        <span>{{ record.fullName }}{{ record.lastName }}</span>
      </template>

      <template v-if="column.dataIndex === 'username'">
        <span>{{ record.username }}</span>
      </template>

      <template v-if="column.dataIndex === 'role'">
        <a-select :dropdownAlign="{ points: ['tr', 'br'] }" :getPopupContainer="trigger => trigger.parentNode"
          v-model:value="record.role" :options="rolesList.map(role => ({ label: role, value: role }))"
          style="width: 100%" @change="(value) => updateRoleHandler(record.id, value)" />
      </template>

      <template v-if="column.dataIndex === 'status'">
        <a-switch :checked="record.status === 'ACTIVE'" :checked-children="t('ACTIVE')"
          :un-checked-children="t('IN_ACTIVE')" @change="(checked) => updateStatusHandler(record.id, checked)" />
      </template>

      <template v-if="column.dataIndex === 'actions'">
        <a-space>
          <a-button size="small" @click="handleEditUser(record)"><icon-edit /></a-button>
          <a-button size="small" @click="handleEditPassword(record.id)"><icon-password /></a-button>
          <a-popconfirm :title="t('SURE_DELETE')" :ok-text="t('DELETE')" :cancel-text="t('CANCEL')"
            @confirm="handleDeleteUser(record.id)">
            <a-button size="small" danger><icon-trash /></a-button>
          </a-popconfirm>
        </a-space>
      </template>

    </template>
  </a-table>
  <pagination-component :total="organizationUserStore.totalElements" />
</template>