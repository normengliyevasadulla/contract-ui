<script setup>
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { defineProps, ref } from 'vue';
import useValidation from '@/composables/validations.js'
import useOrganizations from '@/store/organizations.pinia';
import useModal from '@/composables/useModal.js'

const props = defineProps({
    organization: Object,
    modalKey: Number,
})

const { close } = useModal()
const { requiredField } = useValidation()
const { t } = useI18n()
const organizations = useOrganizations()
const { userLoader } = storeToRefs(organizations)

const organizationForm = ref({
    name: null,
    address: null
})

if (props.organization) {
    organizationForm.value = {
        name: props.organization.name,
        address: props.organization.address
    }
}

function closeForm() {
    close(props.modalKey)
    organizationForm.value.name = null
    organizationForm.value.address = null
}

function formFinish() {
    if (props.organization?.id) {
        organizations.editOrganization(props.organization.id, organizationForm.value, props.modalKey)
    } else {
        organizations.createOrganization(props.modalKey, organizationForm.value)
    }
}
</script>

<template>
    <a-form :model="organizationForm" layout="vertical" @finish="formFinish">
        <div class="modal-form">
            <a-row :gutter="12">
                <a-col :span="12">
                    <a-form-item :rules="[requiredField]" name="name" :label="t('OrganizationView.organization_name')">
                        <a-input :placeholder="t('OrganizationView.organizationForm_name')" v-model:value="organizationForm.name" size="large" />
                    </a-form-item>
                </a-col>

                <a-col :span="12">
                    <a-form-item :rules="[requiredField]" name="address" :label="t('OrganizationView.address')">
                        <a-input :placeholder="t('OrganizationView.organizationForm_address')" v-model:value="organizationForm.address" size="large" />
                    </a-form-item>
                </a-col>
            </a-row>
        </div>

        <div class="modal-buttons">
            <a-button @click="closeForm" size="large">{{ t('CLOSE') }}</a-button>
            <a-button size="large" type="primary" html-type="submit" :loading="userLoader">{{ props.organization?.id ?
                t('UPDATE') : t('SAVE') }}</a-button>
        </div>
    </a-form>
</template>