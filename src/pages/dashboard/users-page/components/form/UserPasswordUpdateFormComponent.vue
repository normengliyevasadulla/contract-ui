<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import useValidation from '@/composables/validations.js'
import useUser from '@/store/user.pinia.js'
import useModal from '@/composables/useModal.js'

const props = defineProps({
    user: Object,
    id: Number,
    modalKey: Number,
})

const { t } = useI18n()
const { close } = useModal()
const { requiredField } = useValidation()
const userPinia = useUser()
const { userLoader } = storeToRefs(userPinia)

const passwordForm = ref({
    newPassword: '',
    confirmPassword: ''
})

function closeForm() {
    close(props.modalKey)
    passwordForm.value = { newPassword: '', confirmPassword: '' }
}

function sendNewPassword() {
    const id = props.id

    userPinia.editPasswordUser(id, {
        newPassword: passwordForm.value.newPassword,
        confirmPassword: passwordForm.value.confirmPassword
    })
        .then(() => {
            closeForm()
        })
}
</script>

<template>
    <a-form :model="passwordForm" layout="vertical" :id="modalKey" @finish="sendNewPassword">
        <div class="modal-form">
            <a-row :gutter="[16, 0]">
                <a-col :lg="12" :md="24" :sm="24">
                    <a-form-item :label="t('UserView.newPassword')" name="newPassword" :rules="[requiredField]">
                        <a-input-password size="large" v-model:value="passwordForm.newPassword"
                            :placeholder="t('UserView.newPassword')" />
                    </a-form-item>
                </a-col>

                <a-col :lg="12" :md="24" :sm="24">
                    <a-form-item :label="t('UserView.refPassword')" name="confirmPassword" :rules="[requiredField]">
                        <a-input-password size="large" v-model:value="passwordForm.confirmPassword"
                            :placeholder="t('UserView.refPassword')" />
                    </a-form-item>
                </a-col>
            </a-row>
        </div>

        <div class="modal-buttons">
            <a-button size="large" @click="closeForm">{{ t('CLOSE') }}</a-button>
            <a-button size="large" type="primary" html-type="submit" :loading="userLoader">{{ t('SAVE') }}</a-button>
        </div>
    </a-form>
</template>