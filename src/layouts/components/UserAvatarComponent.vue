<script setup>
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import UserInfoComponent from '@/layouts/components/UserInfoComponent.vue'
import IconUser from '@/components/icons/outline/IconUser.vue'
import IconDown from '@/components/icons/solid/IconDown.vue'
import useUser from '@/store/user.pinia.js'

const { t, locale } = useI18n()
const userPinia = useUser()
const { user } = storeToRefs(userPinia)

const onChangeLanguage = (val) => {
  localStorage.setItem('locale', val)
  window.location.reload()
}
</script>
<template>
  <a-space>
    <a-select :dropdownAlign="{ points: ['tr', 'br'] }" :getPopupContainer="trigger => trigger.parentNode"
      v-model:value="locale" name="lang" @change="onChangeLanguage">
      <a-select-option value="uz">Uz</a-select-option>
      <a-select-option value="ru">Ru</a-select-option>
      <a-select-option value="en">En</a-select-option>
    </a-select>

    <a-popover placement="topRight" trigger="click" :overlayInnerStyle="{
      width: '200px',
      padding: 0,
      borderRadius: '8px',
      overflow: 'hidden'
    }">
      <template #content>
        <user-info-component :user="user" />
      </template>
      <div class="flex items-center gap-x-2 cursor-pointer justify-between xs:justify-start">
        <a-avatar class="bg-[#f1f2f7] w-[40px] h-[40px]">
          <template #icon>
            <div class="flex justify-center items-center w-full h-full">
              <IconUser class="text-black text-xl" />
            </div>
          </template>
        </a-avatar>
        <div class="hidden xs:flex flex-col h-max">
          <p class="text-sm text-[#1F384C] font-semibold">
            {{ user?.fullName }} {{ user?.lastName }}
          </p>
          <p class="text-[12px]">{{ user?.role ? t(`${user.role}`) : '' }}</p>
        </div>

        <IconDown class="text-[#a6abc8] text-xl" />
      </div>
    </a-popover>
  </a-space>
</template>

<style lang="scss" scoped></style>
