<script setup>
import { computed, ref, shallowRef, onMounted, reactive } from 'vue';
import { templateColumns } from '@/constants/table.js'
import { useI18n } from 'vue-i18n';
import PaginationComponent from '@/components/PaginationComponent.vue'
import EmptyComponent from '@/components/EmptyComponent.vue'
import useTemplates from '@/store/templates.pinia'
import useModal from '@/composables/useModal.js'
import TemplateCreateComponent from './template-form/TemplateCreateComponent.vue';
import useContractKeys from '@/store/contracts.keys.pinia';
import IconUsers from '@/components/icons/outline/IconUsers.vue'
import IconEdit from '@/components/icons/outline/IconEdit.vue'
import IconTrash from '@/components/icons/outline/IconTrash.vue'
import IconEye from '@/components/icons/outline/IconEye.vue'
import useUser from '@/store/user.pinia';
import { storeToRefs } from 'pinia';
import useOperators from '@/store/get.operators.pinia';
import FileComponent from '@/components/FileComponent.vue';
import OperatorPermissionComponent from './OperatorPermissionComponent.vue';
import useQueryParams from '@/composables/useQueryParams.js'

const { setQueries } = useQueryParams()
const operatorsStore = useOperators()
const userStore = useUser()
const { user } = storeToRefs(userStore)
const { t } = useI18n()
const templatesStore = useTemplates()
const columnTemplates = templateColumns()
const { open } = useModal()
const keyStore = useContractKeys()
const loadingUsersBtn = reactive({})

const selectedTemplateId = ref(null)
const openUsers = ref(false)
const isOperator = computed(() => user.value?.role === 'OPERATOR')

const onClose = () => { openUsers.value = false }

const assignOperator = async (id) => {
    loadingUsersBtn[id] = true
    await operatorsStore.getOperators({ templateId: id })
    openUsers.value = true

    setQueries({
        templateId: id
    })

    loadingUsersBtn[id] = false
}

onMounted(() => {
    if (userStore.user.role === 'OPERATOR') templatesStore.getOperatorPermission()
})

function handleView(templateId) {
    selectedTemplateId.value = templateId
    templatesStore.viewTemplate(templateId)
    keyStore.getContractKeys(templateId)
}

const operatorPermissions = computed(() => {
    const perms = {}
    if (!templatesStore.permission || !Array.isArray(templatesStore.permission)) return perms

    templatesStore.permission.forEach(item => {
        if (item && item.templateId) {
            perms[item.templateId] = item.permissions || {}
        }
    })

    return perms
})

function handleEdit(row) {
    open({
        title: t('TemplatesView.edit'),
        closable: true,
        width: '400px',
        component: shallowRef(TemplateCreateComponent),
        props: {
            templates: row
        }
    })
}

function handleDelete(id) {
    templatesStore.deleteTemplate(id)
}
</script>

<template>
    <a-table :loading="templatesStore.userLoader" :columns="columnTemplates" :data-source="templatesStore.templates"
        bordered :pagination="false">
        <template #emptyText>
            <empty-component />
        </template>

        <template #bodyCell="{ column, index, record }">
            <template v-if="column.dataIndex === 'colIndex'">
                {{ (index + 1) + templatesStore.page * templatesStore.size }}
            </template>

            <template v-if="column.dataIndex === 'actions'">
                <a-flex gap="small" justify="center">
                    <a-button class="!w-[30px]" :loading="loadingUsersBtn[record.id] || false"
                        v-if="user.role !== 'OPERATOR'" @click="assignOperator(record.id)" size="small">
                        <template #icon>
                            <IconUsers />
                        </template>
                    </a-button>
                    <a-button :disabled="isOperator && !operatorPermissions[record.id]?.READ"
                        @click="handleView(record.id)" size="small">
                        <IconEye />
                    </a-button>

                    <a-button :disabled="isOperator && !operatorPermissions[record.id]?.UPDATE"
                        @click="handleEdit(record)" size="small">
                        <IconEdit />
                    </a-button>
                    <a-popconfirm :disabled="isOperator && !operatorPermissions[record.id]?.DELETE"
                        :ok-text="t('DELETE')" :cancel-text="t('CANCEL')" :title="t('SURE_DELETE')"
                        @confirm="handleDelete(record.id)">
                        <a-button :disabled="isOperator && !operatorPermissions[record.id]?.DELETE" danger size="small">
                            <IconTrash />
                        </a-button>
                    </a-popconfirm>
                </a-flex>
            </template>
        </template>
    </a-table>

    <a-drawer :loader="operatorsStore.userLoader" :title="t('ContractsView.give_permission')" :width="760"
        :open="openUsers" @close="onClose">
        <template #footer>
            <div class="flex justify-end gap-3">
                <a-button size="large" @click="onClose">{{ t('CLOSE') }}</a-button>
            </div>
        </template>

        <operator-permission-component />
    </a-drawer>
    <file-component :loading="templatesStore.fileLoader" :modalOpen="templatesStore.modalOpen"
        :fileUrl="templatesStore.fileUrl" :templateId="selectedTemplateId" < :mimeType="templatesStore.mimeType"
        :onClose="templatesStore.closeModal" />

    <pagination-component :total="templatesStore.totalElements" />
</template>
