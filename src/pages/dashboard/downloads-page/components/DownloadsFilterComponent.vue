<script setup>
import { useI18n } from 'vue-i18n';
import useDownload from '@/store/downloads.pinia';
import useQueryParams from '@/composables/useQueryParams.js'
import { reactive, ref } from 'vue';
import useUIStore from '@/store/elements.size.pinia'

const responsive = useUIStore()
responsive.initResizeListener()
const { setQueries, getQueries } = useQueryParams()
const downloadStore = useDownload()
const formatSelectValue = ref(getQueries().format)
const { t } = useI18n()

const formatValue = reactive([
    {
        label: "PDF",
        value: "PDF"
    },
    {
        label: "DOCX",
        value: "DOC"
    }
])

const statusValue = ref(getQueries().status)

function refreshDownload() {
    downloadStore.getGenerated({})
}

function onStatusChange(value) {
    setQueries({
        page: 1,
        status: value?.trim() || undefined
    })
}

function changeFormatFile(value) {
    setQueries({
        page: 1,
        format: value?.trim() || undefined
    })
}
</script>

<template>
    <a-space>
        <a-select :dropdownAlign="{ points: ['tr', 'br'] }" :getPopupContainer="trigger => trigger.parentNode"
            style="width: 180px;" class="filter-select" @change="onStatusChange" :size="responsive.size"
            v-model:value="statusValue" allow-clear size="large" :placeholder="t('SELECT_STATUS')">
            <a-select-option value="COMPLETED">{{ t('FINISHED') }}</a-select-option>
            <a-select-option value="INCOMPLETED">{{ t('PENDING') }}</a-select-option>
        </a-select>


        <a-select v-model:value="formatSelectValue" @change="changeFormatFile" allow-clear size="large"
            :placeholder="t('SELECT_FORMAT')" :options="formatValue" :dropdownAlign="{ points: ['tr', 'br'] }"
            :getPopupContainer="trigger => trigger.parentNode" style="width: 180px;" />

        <a-button class="refresh-btn shadow-none gap-2" @click="refreshDownload" :size="responsive.size" type="primary">
            <template #icon>
                <icon-refresh />
            </template>
            {{ t('REFRESH') }}
        </a-button>
    </a-space>
</template>

<style lang="scss" scoped>
@media (max-width: 490px) {
    .filter-select {
        width: 100%;
    }

    .refresh-btn {
        width: 100%;
    }
}
</style>