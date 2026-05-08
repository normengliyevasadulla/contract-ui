<script setup>
import { downloadColumns } from '@/constants/table.js'
import useDownload from '@/store/downloads.pinia';
import PaginationComponent from '@/components/PaginationComponent.vue'
import IconDownload from '@/components/icons/outline/IconDownload.vue'
import { useI18n } from 'vue-i18n';

const { t } = useI18n()
const downloadStore = useDownload()
const downloadTableColumns = downloadColumns(downloadButton)

function downloadButton(id) {
    downloadStore.downloadFile(id)
}
</script>

<template>
    <a-table :loading="downloadStore.userLoader" bordered :pagination="false" :columns="downloadTableColumns"
        :data-source="downloadStore.generatedList">
        <template #emptyText>
            <empty-component />
        </template>

        <template #bodyCell="{ column, record, index }">
            <template v-if="column.dataIndex === 'colIndex'">
                {{ index + 1 + downloadStore.page * downloadStore.size }}
            </template>

            <template v-if="column.dataIndex === 'fileType'">
                <span class="uppercase">{{ record?.format }}</span>
            </template>

            <template v-else-if="column.dataIndex === 'downloadStatus'">
                <a-tag class="text-[16px] px-[10px] py-[2px]"
                    :color="record.downloadStatus === 'COMPLETED' ? 'green' : 'processing'">
                    {{ $t('DownloadsView.statusDownload.' + record.downloadStatus) }}
                </a-tag>
            </template>

            <template v-if="column.dataIndex === 'actions'">
                <a-button class="shadow-none" @click="downloadButton(record.id)" size="middle" type="primary">{{
                    t("DOWNLOAD") }}
                    <icon-download /></a-button>
            </template>
        </template>
    </a-table>

    <pagination-component :total="downloadStore.totalElements" />
</template>