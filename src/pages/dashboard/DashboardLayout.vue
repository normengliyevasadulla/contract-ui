<script setup>
import { ref, computed, onMounted, onUnmounted, onBeforeMount } from 'vue'
import { storeToRefs } from 'pinia'
import useUser from '@/store/user.pinia.js'
import SidebarMenuComponent from '@/layouts/components/SidebarMenuComponent.vue'
import NavbarComponent from '@/layouts/components/NavbarComponent.vue'
import LoaderMainComponent from '@/components/LoaderMainComponent.vue'
import { useRoute, useRouter } from 'vue-router'
import dashboardRouter from '@/routers/dashboard.router.js'
import BurgerIconComponent from '@/components/icons/solid/BurgerIconComponent.vue'
import IconLeftDouble from '@/components/icons/outline/IconLeftDouble.vue'
import IconRightDouble from '@/components/icons/outline/IconRightDouble.vue'
import IconClose from '@/components/icons/outline/IconClose.vue'

const collapsedMobil = ref(false)
const userStore = useUser()
const { user } = storeToRefs(userStore)
const router = useRouter()
const route = useRoute()

const isMobile = ref(false)
const drawerVisible = ref(false)

const checkScreenSize = () => {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  checkScreenSize()
  window.addEventListener('resize', checkScreenSize)
})
onUnmounted(() => {
  window.removeEventListener('resize', checkScreenSize)
})

const siderWidth = computed(() => (isMobile.value ? 80 : 270))

async function getMe() {
    try {

      const role = await userStore.getUserMe()

      const defaultPage = dashboardRouter.find((item) =>
        item.meta?.roles?.includes(role)
      )
      if (defaultPage && route.name === 'DashboardView') {
        router.replace({ name: defaultPage.name })
      }
    } catch (error) {
      console.error('getUserMe error:', error)
    }
}

onBeforeMount(() => {
  getMe()
})

function openDrawer() {
  drawerVisible.value = true
}
</script>

<template>
  <loader-main-component :loading="userStore.userMe" size="large">
    <a-layout class="layout-container">
      <a-layout-sider v-if="!isMobile" :trigger="null" :collapsed="collapsedMobil" collapsible :width="siderWidth">
        <div class="logo flex items-center gap-1 justify-center">
          <img src="../../assets/images/logo.svg" alt="" class="w-10 h-10" />
          <p v-if="!collapsedMobil" class="p-0 !text-xl !leading-[18px] !mt-0.5">CONTRACTS</p>
          <div class="absolute top-[8px] -right-[40px] w-[40px] h-[40px] bg-[#f1f2f7] 
         flex items-center justify-center 
         rounded-tr-[18px] rounded-br-[18px]">
            <button @click="collapsedMobil = !collapsedMobil" class="text-gray text-xl">
              <icon-right-double v-if="collapsedMobil" />
              <icon-left-double v-else />
            </button>
          </div>
        </div>
        <sidebar-menu-component :collapsed="collapsedMobil" />
      </a-layout-sider>

      <a-drawer placement="left" :visible="drawerVisible" @close="drawerVisible = false" :bodyStyle="{ padding: 0 }"
        :closable="false" width="270" class="custom-drawer">
        <div class="logo flex items-center gap-1 justify-center p-4 border-b">
          <img src="../../assets/images/logo.svg" alt="" class="w-10 h-10" />
          <p class="p-0 !text-xl !leading-[18px] !mt-0.5">CONTRACTS</p>
        </div>
        <sidebar-menu-component />

        <div class="drawer-close-btn">
          <button @click="drawerVisible = false">
            <icon-close />
          </button>
        </div>
      </a-drawer>

      <a-layout class="layout-main">
        <a-layout-header class="flex items-center justify-between">
          <div v-if="isMobile" @click="openDrawer" class="cursor-pointer">
            <burger-icon-component />
          </div>
          <navbar-component />
        </a-layout-header>

        <a-layout-content>
          <router-view />
        </a-layout-content>
      </a-layout>
    </a-layout>
  </loader-main-component>
</template>

<style lang="scss" scoped>
.logo {
  height: 64px;
  border-bottom: 1px solid #c8cbd9;
  display: flex;
  align-items: center;

  p {
    font-family: Arial, serif;
    font-size: 32px;
    font-weight: bold;
  }
}

.custom-drawer {
  .ant-drawer-content-wrapper {
    position: relative;
  }

  .drawer-close-btn {
    position: absolute;
    top: 8px;
    right: -40px;
    width: 40px;
    height: 40px;
    background: #ffff;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top-right-radius: 24px;
    border-bottom-right-radius: 24px;
  }
}
</style>
