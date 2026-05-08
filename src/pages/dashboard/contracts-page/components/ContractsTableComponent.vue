<script setup>
import { contractColumns } from '@/constants/table.js'
import useContracts from '@/store/contracts.pinia';
import PaginationComponent from '@/components/PaginationComponent.vue'
import EmptyComponent from '@/components/EmptyComponent.vue'
import { ref, computed, shallowRef, onMounted, reactive } from 'vue';
import { useI18n } from 'vue-i18n';
import useUser from '@/store/user.pinia.js'
import { storeToRefs } from 'pinia'
import useModal from '@/composables/useModal.js'
import EditContractComponent from '../../director-templates-page/components/template-form/EditContractComponent.vue';
import useOperators from '@/store/get.operators.pinia';
import useQueryParams from '@/composables/useQueryParams.js'
import IconEdit from '@/components/icons/outline/IconEdit.vue'
import IconTrash from '@/components/icons/outline/IconTrash.vue'
import IconUsers from '@/components/icons/outline/IconUsers.vue'
import ContractOperatorsComponent from './ContractOperatorsComponent.vue';

const { open } = useModal()
const userStore = useUser()
const { user } = storeToRefs(userStore)
const { t } = useI18n()
const { setQueries } = useQueryParams()
const operatorsStore = useOperators()
const contractsStore = useContracts()
const onClose = () => { openUsers.value = false }
const contractColumn = contractColumns()
const loadingUsersBtn = reactive({})

const openUsers = ref(false)

onMounted(() => {
  if (userStore.user.role === "OPERATOR") contractsStore.getOperatorPermission()
})

const isOperator = computed(() => userStore.user.role === 'OPERATOR')
const selectedRowKeys = computed({
  get: () => contractsStore.selectedRowKeys,
  set: (val) => contractsStore.setSelectedRowKeys(val)
})

const rowSelection = computed(() => ({
  checkStrictly: false,
  selectedRowKeys: selectedRowKeys.value,
  onChange: (keys, rows) => {
    selectedRowKeys.value = keys
    contractsStore.setSelectedContracts(rows)
  }
}))

const operatorPermissions = computed(() => {
  const perms = {}
  if (!contractsStore.permission || !Array.isArray(contractsStore.permission)) return perms

  contractsStore.permission.forEach(item => {
    if (item && item.contractId) {
      perms[item.contractId] = item.permissions || {}
    }
  })
  return perms
})

const handleUsers = async (id) => {
  loadingUsersBtn[id] = true
  await operatorsStore.getContractOperators({ contractId: id })
  openUsers.value = true

  setQueries({
    contractId: id
  })
  loadingUsersBtn[id] = false
}

function handleDelete(id) {
  contractsStore.deleteContract(id)
}

function handleEdit(id) {
  open({
    title: t('TemplatesView.edit_fields'),
    closable: true,
    width: '600px',
    component: shallowRef(EditContractComponent),
    props: { contractId: id }
  })
  contractsStore.getEditContracValues(id)
}
</script>

<template>
  <a-table :loading="contractsStore.userLoader" :row-key="record => record.id" bordered :row-selection="rowSelection"
    :pagination="false" :columns="contractColumn" :data-source="contractsStore.contracts">
    <template #emptyText>
      <empty-component />
    </template>
    <template #bodyCell="{ column, index, record }">
      <template v-if="column.dataIndex === 'colIndex'">
        {{ (index + 1) + contractsStore.page * contractsStore.size }}
      </template>

      <template v-if="column.dataIndex === 'actions'">
        <a-flex gap="small" justify-center>
          <a-button class="!w-[30px]" :loading="loadingUsersBtn[record.id] || false" size="small"
            v-if="user.role !== 'OPERATOR'" @click="handleUsers(record.id)">
            <template #icon>
              <icon-users />
            </template>
          </a-button>

          <a-button :disabled="isOperator && !operatorPermissions[record.id]?.UPDATE" size="small"
            @click="handleEdit(record.id)">
            <icon-edit />
          </a-button>

          <a-popconfirm :disabled="isOperator && !operatorPermissions[record.id]?.DELETE" :ok-text="t('DELETE')"
            :cancel-text="t('CANCEL')" :title="t('SURE_DELETE')" @confirm="handleDelete(record.id)">
            <a-button :disabled="isOperator && !operatorPermissions[record.id]?.DELETE" danger size="small">
              <IconTrash />
            </a-button>
          </a-popconfirm>
        </a-flex>
      </template>
    </template>
  </a-table>

  <a-drawer :title="t('ContractsView.give_permission')" :width="760" :open="openUsers" @close="onClose">
    <template #footer>
      <div class="flex justify-end gap-3">
        <a-button size="large" @click="onClose">{{ t('CLOSE') }}</a-button>
      </div>
    </template>
    <contract-operators-component />
  </a-drawer>
  <pagination-component :total="contractsStore.totalElements" />
</template>