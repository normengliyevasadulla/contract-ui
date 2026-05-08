<script setup>
import IconUpload from '@/components/icons/outline/IconUpload.vue'
import { ref, defineProps, watch, nextTick } from 'vue';
import { useI18n } from 'vue-i18n';
import useValidation from '@/composables/validations.js';
import useTemplates from '@/store/templates.pinia';
import useModal from '@/composables/useModal.js'
import { Upload } from 'ant-design-vue';

const props = defineProps({
    templates: Object,
    modalKey: Number,
})

const { close } = useModal()
const { t } = useI18n()
const { requiredField } = useValidation();
const templateStore = useTemplates()

const formRef = ref(null)
const templateForm = ref({
    title: null,
    file: null
})

const beforeUpload = (file) => {
    const isSize = file.size / 1024 / 1024 < 5
    const isDocx = file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    if (!isDocx) {
        templateForm.value.file = 'INVALID_FILE'
        nextTick(() => formRef.value?.validateFields(['file']))
        return Upload.LIST_IGNORE
    }

    if (!isSize) {
        templateForm.value.file = 'INVALID_SIZE_FILE'
        nextTick(() => formRef.value?.validateFields(['file']))
        return Upload.LIST_IGNORE
    }
    templateForm.value.file = file
    return false
}

const fileValidator = async () => {
    if (!templateForm.value.file && !props.templates?.id) {
        return Promise.reject(t('TemplatesView.file_required'))
    }
    if (templateForm.value.file === 'INVALID_FILE') {
        return Promise.reject(t('TemplatesView.only_docx'))
    }
    if (templateForm.value.file === 'INVALID_SIZE_FILE') return Promise.reject(t("TemplatesView.size_invalid"))
}

watch(
    () => props.templates,
    (newVal) => {
        if (newVal) {
            templateForm.value.title = newVal.title || ''
            templateForm.value.file = null
        }
    },
    { immediate: true }
)

function closeForm() {
    close(props.modalKey)
    templateForm.value.title = null
    templateForm.value.file = null
}

async function formFinish() {
    try {
        await formRef.value.validate()
        if (props.templates?.id) {
            templateStore.editTemplate(props.templates.id, templateForm.value, props.modalKey)
        } else {
            templateStore.createTemplate(props.modalKey, templateForm.value)
        }
    } catch (e) {
    }
}
</script>

<template>
    <a-form ref="formRef" :model="templateForm" layout="vertical" @finish="formFinish" class="form-wrapper">
        <div class="form-scroll">
            <a-form-item :rules="[requiredField]" name="title" :label="t('TemplatesView.name')">
                <a-input :placeholder="t('TemplatesView.enter_name')" v-model:value="templateForm.title" size="large" />
            </a-form-item>

            <a-form-item :label="t('TemplatesView.file')" name="file" :rules="[{ validator: fileValidator }]">
                <a-upload accept=".docx" :max-count="1" :before-upload="beforeUpload" name="file">
                    <a-button size="large">
                        <icon-upload />
                        {{ t('TemplatesView.enter_file') }}
                    </a-button>
                </a-upload>
            </a-form-item>
        </div>

        <div class="modal-buttons">
            <a-button @click="closeForm" size="large">{{ t('CLOSE') }}</a-button>
            <a-button size="large" type="primary" html-type="submit" :loading="templateStore.userLoader">
                {{ props.templates?.id ? t('UPDATE') : t('SAVE') }}
            </a-button>
        </div>
    </a-form>
</template>

<style scoped>
.form-wrapper {
    display: flex;
    flex-direction: column;
    height: 100%;
    max-height: 70vh;
}

.form-scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding-right: 8px;
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.modal-buttons {
    flex-shrink: 0;
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 8px 0;
}
</style>