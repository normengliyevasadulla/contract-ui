<script setup>
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { defineProps, ref, computed } from 'vue';
import useQueryParams from '@/composables/useQueryParams.js'
import useValidation from '@/composables/validations.js';
import useOrganizationsUsers from '@/store/organizations.users.pinia';
import useModal from '@/composables/useModal.js';
import useUser from '@/store/user.pinia';

const props = defineProps({
    organizationUsers: Object,
    modalKey: Number,
});

const { user } = useUser()
const { getQueries } = useQueryParams()
const { close } = useModal();
const { requiredField } = useValidation();
const { t } = useI18n();
const organizationsUser = useOrganizationsUsers();
const { userLoader } = storeToRefs(organizationsUser);
const organizationForm = ref({
    fullName: null,
    lastName: null,
    username: null,
    password: null,
});

const isEditMode = computed(() => !!props.organizationUsers?.id)

if (props.organizationUsers) {
    organizationForm.value = {
        fullName: props.organizationUsers.fullName,
        lastName: props.organizationUsers.lastName,
        username: props.organizationUsers.username,
    };
}

function closeForm() {
    close(props.modalKey);
    organizationForm.value.fullName = null;
    organizationForm.value.lastName = null;
    organizationForm.value.username = null;
}

function formFinish() {
    const queries = getQueries()
    const organisationId = queries.users
    if (props.organizationUsers?.id) {
        organizationsUser.editOrganizationUser(props.organizationUsers.id, organizationForm.value, props.modalKey)
    } else {
        const formWithOrgId = {
            ...organizationForm.value,
            organisationId: organisationId,
        }
        organizationsUser.createOrganizationUser(props.modalKey, formWithOrgId)
    }
}
</script>

<template>
    <a-form :model="organizationForm" layout="vertical" @finish="formFinish">
        <div class="modal-form">
            <a-row :gutter="12">
                <a-col :span="12">
                    <a-form-item :rules="[requiredField]" name="fullName" :label="t('UserView.firstName')">
                        <a-input :placeholder="t('UserView.enterFirstName')" v-model:value="organizationForm.fullName"
                            size="large" />
                    </a-form-item>
                </a-col>

                <a-col :span="12">
                    <a-form-item :rules="[requiredField]" name="lastName" :label="t('UserView.lastName')">
                        <a-input :placeholder="t('UserView.enterLastName')" v-model:value="organizationForm.lastName"
                            size="large" />
                    </a-form-item>
                </a-col>
            </a-row>

            <a-row :gutter="12">
                <a-col :span="12">
                    <a-form-item :rules="[requiredField]" name="username" :label="t('UserView.enterUsername')">
                        <a-input :placeholder="t('UserView.enterUsername')" v-model:value="organizationForm.username"
                            size="large" />
                    </a-form-item>
                </a-col>

                <a-col v-if="!isEditMode" :span="12">
                    <a-form-item :rules="[requiredField]" name="password" :label="t('UserView.password')">
                        <a-input-password autocomplete="new-password" :placeholder="t('UserView.enterPassword')"
                            v-model:value="organizationForm.password" size="large" />
                    </a-form-item>
                </a-col>
            </a-row>
        </div>

        <div class="modal-buttons">
            <a-button @click="closeForm" size="large">{{ t('CLOSE') }}</a-button>
            <a-button size="large" type="primary" html-type="submit" :loading="userLoader">
                {{ props.organizationUsers?.id ? t('UPDATE') : t('SAVE') }}
            </a-button>
        </div>
    </a-form>
</template>
