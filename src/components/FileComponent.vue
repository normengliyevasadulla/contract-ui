<script setup>
import { computed, ref, watch } from "vue";
import { renderAsync } from "docx-preview";
import SwitchStatusCreateContract from "../pages/dashboard/director-templates-page/components/template-form/SwitchStatusCreateContract.vue";
import useUser from "../store/user.pinia";
import useTemplates from "../store/templates.pinia";

const props = defineProps({
    modalOpen: Boolean,
    fileUrl: String,
    mimeType: String,
    onClose: Function,
    loading: Boolean,
    templateId: Number
})

const { user } = useUser()
const templateStore = useTemplates()

const operatorPermissions = computed(() => {
    const perms = {}
    if (!templateStore.permission || !Array.isArray(templateStore.permission)) return perms

    templateStore.permission.forEach(item => {
        if (item && item.templateId) {
            perms[item.templateId] = item.permissions || {}
        }
    })
    return perms
})

const canShowSwitch = computed(() => {
    if (user.role === "DIRECTOR") return true
    if (user.role === "OPERATOR" && operatorPermissions.value[props.templateId]?.SWITCH) {
        return true
    }
    return false
})

const container = ref(null);

watch(() => props.fileUrl, async (newUrl) => {
    if (newUrl && props.mimeType?.includes("application/vnd.openxmlformats-officedocument.wordprocessingml.document")) {
        const resp = await fetch(newUrl);
        const blob = await resp.blob();
        container.value.innerHTML = "";
        renderAsync(blob, container.value);
    }
});
</script>

<template>
    <a-modal v-model:open="props.modalOpen" width="90%" :footer="null"
        title="Shablon maydonlarini tahrirlash va ko'rish" @cancel="props.onClose">
        <a-spin :spinning="props.loading">
            <div class="flex justify-between items-start !p-2">
                <switch-status-create-contract v-if="canShowSwitch" />
                <div v-if="props.mimeType?.includes('application/vnd.openxmlformats-officedocument.wordprocessingml.document')"
                    ref="container" class="docx-wrapper" style="height: 60vh; overflow: auto;"
                    :class="user.role === 'ADMIN' ? 'w-full' : 'w-[80%]', !canShowSwitch ? 'w-full' : 'w-[80%]'">
                </div>

                <div v-else class="p-5 text-center text-gray-500">
                    Faylni ko‘rsatib bo‘lmaydi. Yuklab oling.
                    <br />
                    <a :href="props.fileUrl" download="file" class="text-blue-500 underline">Yuklab olish</a>
                </div>
            </div>
        </a-spin>
    </a-modal>
</template>
