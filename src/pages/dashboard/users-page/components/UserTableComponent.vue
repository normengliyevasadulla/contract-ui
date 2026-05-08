<script setup>
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { userColumns } from '@/constants/table.js'
import useUser from '@/store/user.pinia.js'
import useCore from '@/store/core.pinia.js'
import EmptyComponent from '@/components/EmptyComponent.vue'
import PaginationComponent from '@/components/PaginationComponent.vue'
import IconDown from '@/components/icons/solid/IconDown.vue'
import IconEdit from '@/components/icons/outline/IconEdit.vue'
import { shallowRef } from 'vue'
import useModal from '@/composables/useModal.js'
import IconTrash from '@/components/icons/outline/IconTrash.vue'
import UserFormComponent from './form/UserFormComponent.vue'
import IconPassword from '../../../../components/icons/outline/IconPassword.vue'
import UserPasswordUpdateFormComponent from './form/UserPasswordUpdateFormComponent.vue'

const { t } = useI18n()
const { open } = useModal()
const columns = userColumns()
const corePinia = useCore()
const userPinia = useUser()
const { users, userLoader } = storeToRefs(userPinia)
const roles = [
  'OPERATOR',
  'DIRECTOR',
]

function handleChangeRole(id, role) {
  userPinia.changeRole(id, role)
}

function changeUserStatus(record, checked) {
  const newStatus = checked ? 'ACTIVE' : 'INACTIVE'
  record.status = newStatus
  userPinia.changeStatus(record.id, newStatus)
}

function deleteUser(userId) {
  userPinia.deleteUser(userId)
}

function editUser(row) {
  open({
    title: t('UserView.edit'),
    closable: true,
    width: '600px',
    component: shallowRef(UserFormComponent),
    props: {
      user: row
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
</script>
<template>
  <a-table class="custom-table-class" :columns="columns" :loading="userLoader" :data-source="users.content"
    :pagination="false" bordered>
    <template #emptyText>
      <empty-component />
    </template>
    <template #bodyCell="{ column, record, index }">
      <template v-if="column.dataIndex === 'colIndex'">
        {{ (index + 1) + users.page * users.size }}
      </template>
      <template v-if="column.dataIndex === 'firstName'">
        <span>{{ record?.fullName }} {{ record?.lastName }}</span>
      </template>
      <template v-if="column.dataIndex === 'role'">
        <a-dropdown :disabled="record.role === 'DIRECTOR'" placement="bottomRight" trigger="click" @click.stop>
          <a-button :loading="corePinia.isLoading(`user-change-role-${record.id}`)" size="small"
            class="flex items-center gap-x-2">
            {{ record.role }}
            <IconDown />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item v-for="role in roles" :key="role"
                @click="record.role !== role ? handleChangeRole(record?.id, role) : null">
                {{ t(role) }}
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </template>
      <template v-if="column.dataIndex === 'status'">
        <a-switch :disabled="record.role === 'DIRECTOR'" :checked="record.status === 'ACTIVE'"
          :loading="corePinia.isLoading(`user-change-status-${record.id}`)" :checked-children="t('ACTIVE')"
          :un-checked-children="t('IN_ACTIVE')" @change="checked => changeUserStatus(record, checked)" />

      </template>
      <template v-if="column.dataIndex === 'actions'">
        <a-flex gap="small" justify="center">
          <a-button :disabled="record.role === 'DIRECTOR'" @click="editUser(record)" size="small">
            <IconEdit />
          </a-button>

          <a-button :disabled="record.role === 'DIRECTOR'" size="small" @click="handleEditPassword(record.id)">
            <icon-password />
          </a-button>

          <a-popconfirm :disabled="record.role === 'DIRECTOR'" :ok-text="t('DELETE')" :cancel-text="t('CANCEL')"
            :title="t('SURE_DELETE')" @confirm="deleteUser(record.id)">
            <a-button :disabled="record.role === 'DIRECTOR'" danger size="small">
              <IconTrash />
            </a-button>
          </a-popconfirm>
        </a-flex>
      </template>
    </template>
  </a-table>
  <pagination-component :total="users.totalElements" :current-page="users.page + 1" :page-size="users.size" />
</template>

<style lang="scss" scoped></style>
