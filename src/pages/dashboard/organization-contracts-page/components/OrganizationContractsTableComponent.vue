<script setup>
import { organizationContractsColumns } from '@/constants/table.js'
import IconEye from '@/components/icons/outline/IconEye.vue'
import PaginationComponent from '@/components/PaginationComponent.vue'
import useOrganizationContracts from '@/store/organization.contracts.pinia'
import { storeToRefs } from 'pinia'
import FileComponent from '@/components/FileComponent.vue'


const contractsColumn = organizationContractsColumns()
const organizationContractsStore = useOrganizationContracts()
const { organizationContracts } = storeToRefs(organizationContractsStore)

function handleView(id) {
    organizationContractsStore.viewOrganizationContracts(id)
    organizationContractsStore.modalOpen = true
}
</script>

<template>
    <a-table :loading="organizationContractsStore.userLoader" :row-key="record => record.id" bordered
        :pagination="false" :columns="contractsColumn" :data-source="organizationContracts">
        <template #emptyText>
            <empty-component />
        </template>
        <template #bodyCell="{ column, index, record }">
            <template v-if="column.dataIndex === 'colIndex'">
                {{ (index + 1) + organizationContractsStore.page * organizationContractsStore.size }}
            </template>

            <template v-if="column.dataIndex === 'name'">
                <span>{{ record.title }}</span>
            </template>

            <template v-if="column.dataIndex === 'createdBy'">
                <span>{{ record.fullName }} {{ record.lastName }}</span>
            </template>

            <div class="flex justify-center items-center" v-if="column.dataIndex === 'actions'">
                <a-flex gap="small" justify-center>
                    <a-button size="small" @click="handleView(record.id)">
                        <icon-eye />
                    </a-button>
                </a-flex>
            </div>
        </template>
    </a-table>
    <file-component :loading="organizationContractsStore.fileLoader" :modalOpen="organizationContractsStore.modalOpen"
        :fileUrl="organizationContractsStore.fileUrl" :mimeType="organizationContractsStore.mimeType"
        :onClose="organizationContractsStore.closeModal" />

    <pagination-component :total="organizationContractsStore.totalElements" />
</template>