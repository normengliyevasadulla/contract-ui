<script setup>
import IconPermission from '@/components/icons/outline/IconPermission.vue';
import useOperators from '@/store/get.operators.pinia';
import { debounce } from '@/utils/helpers/index.js'
import useQueryParams from '@/composables/useQueryParams.js'
import { useI18n } from 'vue-i18n';
import { computed, reactive, watch } from 'vue';
import useTemplates from '@/store/templates.pinia';

const { t } = useI18n()
const { setQueries, getQueries } = useQueryParams()
const operatorsStore = useOperators()
const templateStore = useTemplates()

const switchStates = reactive({})
const switchLoadingStates = reactive({})

const templateId = computed(() => getQueries().templateId)

const initSwitchStates = (operators) => {
    if (!operators) return;
    operators.forEach(op => {
        switchStates[op.id] = {
            DELETE: !!op.permissions.DELETE,
            UPDATE: !!op.permissions.UPDATE,
            READ: !!op.permissions.READ,
            CREATE: !!op.permissions.CREATE,
            SWITCH: !!op.permissions.SWITCH,
        }
    });
}

const handleSwitchChange = async (operatorId, key, checked) => {
    if (!switchStates[operatorId]) {
        switchStates[operatorId] = {}
    }
    switchStates[operatorId][key] = checked
    if (!switchLoadingStates[operatorId]) {
        switchLoadingStates[operatorId] = {}
    }
    switchLoadingStates[operatorId][key] = true

    const payload = {
        operatorId,
        permissions: [
            { permission: key, enabled: checked }
        ]
    }

    try {
        const response = await templateStore.operatorAssign(templateId.value, payload)

        if (response?.data) {
            const operatorIndex = operatorsStore.operators.findIndex(op => op.id === operatorId)
            if (operatorIndex !== -1) {
                operatorsStore.operators[operatorIndex].permissionCountResponse.grantedPermissions = response.data.grantedPermissions
                operatorsStore.operators[operatorIndex].permissionCountResponse.totalPermission = response.data.totalPermission || operatorsStore.operators[operatorIndex].permissionCountResponse.totalPermission
            }
        }
    } catch (e) {
    } finally {
        switchLoadingStates[operatorId][key] = false
    }
}


const searchOperator = debounce((value) => {
    setQueries({
        page: 1,
        search: value?.trim() || undefined
    })
    operatorsStore.getOperators({ search: value?.trim() || undefined, templateId: templateId.value })
}, 500)


const handleScroll = async (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target
    if (scrollTop + clientHeight >= scrollHeight - 5) {
        if (!operatorsStore.userLoader && operatorsStore.operators.length < operatorsStore.total) {
            const nextPage = operatorsStore.page + 1
            await operatorsStore.getOperators({ templateId: templateId, page: nextPage, size: operatorsStore.size, append: true })
        }
    }
}

watch(templateId, async (newTemplateId) => {
    if (newTemplateId) {
        initSwitchStates(operatorsStore.operators)
    }
}, { immediate: true })
</script>

<template>
    <a-spin :spinning="operatorsStore.userLoader">
        <a-input @input="searchOperator($event.target.value)" size="large" placeholder="Operator Ismini yozing"
            style="width: 220px;" />
        <div class="max-h-[620px] min-h-[400px] !mt-[20px] overflow-y-auto" @scroll="handleScroll">
            <div v-for="(op, index) in operatorsStore.operators" :key="op.id"
                class="flex gap-3 justify-between items-center">
                <div class="font-500 text-gray-700 text-[16px] w-[40%]">
                    {{ op.fullName }} {{ op.lastName }}
                </div>
                <div class="flex !mt-[10px] justify-center items-center gap-[10px]">
                    <p class="text-[16px]">
                        {{ op.permissionCountResponse.totalPermission }}/{{
                            op.permissionCountResponse.grantedPermissions }}
                    </p>

                    <a-select mode="multiple" allow-clear :show-search="false" :popupMatchSelectWidth="false"
                        size="large" class="custom-operator-select w-[60px]" :dropdownAlign="{ points: ['tr', 'br'] }"
                        :getPopupContainer="trigger => trigger.parentNode" @select="() => false">
                        <template #placeholder>
                            <div class="custom-placeholder !p-none">
                                <IconPermission class="placeholder-icon" />
                            </div>
                        </template>

                        <template #dropdownRender>
                            <div class="p-2 w-[250px] !text-black">
                                <div class="flex items-center py-1 w-[380px]">
                                    <span class="mr-auto">{{ t("DELETE_PERMISSION_OPERATOR") }}</span>
                                    <a-switch size="small"
                                        :disabled="Object.values(switchLoadingStates[op.id] || {}).some(v => v === true) && !switchLoadingStates[op.id]?.DELETE"
                                        :loading="switchLoadingStates[op.id]?.DELETE"
                                        :checked="switchStates[op.id]?.DELETE"
                                        @change="checked => handleSwitchChange(op.id, 'DELETE', checked)" />
                                </div>

                                <div class="flex items-center py-1 w-[380px]">
                                    <span class="mr-auto">{{ t("EDIT_PERMISSION_OPERATOR") }}</span>
                                    <a-switch size="small"
                                        :disabled="Object.values(switchLoadingStates[op.id] || {}).some(v => v === true) && !switchLoadingStates[op.id]?.UPDATE"
                                        :loading="switchLoadingStates[op.id]?.UPDATE"
                                        :checked="switchStates[op.id]?.UPDATE"
                                        @change="checked => handleSwitchChange(op.id, 'UPDATE', checked)" />
                                </div>

                                <div class="flex items-center py-1 w-[380px]">
                                    <span class="mr-auto">{{ t("VIEW_PERMISSION_OPERATOR") }}</span>
                                    <a-switch size="small"
                                        :disabled="Object.values(switchLoadingStates[op.id] || {}).some(v => v === true) && !switchLoadingStates[op.id]?.READ"
                                        :loading="switchLoadingStates[op.id]?.READ" :checked="switchStates[op.id]?.READ"
                                        @change="checked => handleSwitchChange(op.id, 'READ', checked)" />
                                </div>

                                <div class="flex items-center py-1 w-[380px]">
                                    <span class="mr-auto">{{ t("CREATE_PERMISSION_OPERATOR") }}</span>
                                    <a-switch size="small"
                                        :disabled="Object.values(switchLoadingStates[op.id] || {}).some(v => v === true) && !switchLoadingStates[op.id]?.CREATE"
                                        :loading="switchLoadingStates[op.id]?.CREATE"
                                        :checked="switchStates[op.id]?.CREATE"
                                        @change="checked => handleSwitchChange(op.id, 'CREATE', checked)" />
                                </div>

                                <div class="flex items-center py-1 w-[380px]">
                                    <span class="mr-auto">{{ t("SWITCH_PERMISSION_OPERATOR") }}</span>
                                    <a-switch size="small"
                                        :disabled="Object.values(switchLoadingStates[op.id] || {}).some(v => v === true) && !switchLoadingStates[op.id]?.SWITCH"
                                        :loading="switchLoadingStates[op.id]?.SWITCH"
                                        :checked="switchStates[op.id]?.SWITCH"
                                        @change="checked => handleSwitchChange(op.id, 'SWITCH', checked)" />
                                </div>
                            </div>
                        </template>

                        <template #suffixIcon></template>
                    </a-select>
                </div>
            </div>
        </div>
    </a-spin>
</template>

<style>
.custom-operator-select .ant-select-dropdown {
    width: 400px !important;
    z-index: 9999 !important;
}

.ant-select-dropdown-placement-bottomLeft {
    left: auto !important;
    right: 0 !important;
}

.custom-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    color: gray;
}

.placeholder-icon {
    width: 20px;
    height: 20px;
}

.custom-operator-select .ant-select-selection-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 !important;
}
</style>