<script setup>
import { shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import useModal from '@/composables/useModal.js'
import useCore from '@/store/core.pinia.js'
import useUser from '@/store/user.pinia.js'
import UserFormComponent from '../../pages/dashboard/users-page/components/form/UserFormComponent.vue'
import UserPasswordUpdateFormComponent from '../../pages/dashboard/users-page/components/form/UserPasswordUpdateFormComponent.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const { t } = useI18n()
const { open } = useModal()
const corePinia = useCore()
const userPinia = useUser()
const { user, userLoader } = storeToRefs(userPinia)

const logOut = () => {
  corePinia.logout()
  router.replace({ name: 'AppView' })
}

function openProfileForm() {
  open({
    title: t('UserView.editProfile'),
    closable: true,
    width: '600px',
    component: shallowRef(UserFormComponent),
    props: {
      user: user.value
    }
  })
}

function openPasswordForm() {
  open({
    title: t("UserView.update_password"),
    closable: true,
    width: '600px',
    component: shallowRef(UserPasswordUpdateFormComponent),
  })
}
</script>
<template>
  <div class="user-info">
    <a-menu class="" :selectable="false">
      <div class="flex-col justify-center text-start items-center h-max pt-[20px] pl-[20px] pb-[10px]">
        <p class=" text-sm text-[#1F384C] font-semibold">
          {{ user?.fullName }} {{ user?.lastName }}
        </p>
        <p class="text-[12px]">{{ user?.role ? t(`${user.role}`) : '' }}</p>
      </div>
      <a-menu-item @click="openProfileForm">
        <span class="text-base">{{ t('UserView.editProfile') }}</span>
      </a-menu-item>
      <a-menu-item @click="openPasswordForm">
        <span class="text-base">{{ t("UserView.update_password") }}</span>
      </a-menu-item>
      <a-popconfirm :title="t('SURE_LOGOUT')" @confirm="logOut" :ok-text="t('OUT')" :cancel-text="t('CANCEL')">
        <a-menu-item>
          <span class="text-red-500">{{ t('LOG_OUT') }}</span>
        </a-menu-item>
      </a-popconfirm>
    </a-menu>
  </div>
</template>

<style lang="scss" scoped></style>
