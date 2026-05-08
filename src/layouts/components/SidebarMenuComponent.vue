<script setup>
import { computed, h, reactive, toRefs } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import useUser from '@/store/user.pinia.js'
import IconUsers from '@/components/icons/outline/IconUsers.vue'
import IconCopy from '@/components/icons/outline/IconCopy.vue'
import IconEdit from '@/components/icons/outline/IconEdit.vue'
import IconDownload from '@/components/icons/outline/IconDownload.vue'
import IconOrganization from '@/components/icons/outline/IconOrganization.vue'
import IconFile from '../../components/icons/outline/IconFile.vue'

const props = defineProps({
  isMobile: {
    type: Boolean,
    default: false
  },
  collapsed: {
    type: Boolean,
    default: false
  }
})

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const pages = reactive([
  {
    path: 'users',
    key: 'users',
    name: 'UserView',
    label: t('document_title.UserView'),
    icon: () => h(IconUsers)
  },
  {
    path: 'templates',
    key: 'templates',
    name: 'TemplatesView',
    label: t('document_title.TemplatesView'),
    icon: () => h(IconCopy)
  },
  {
    path: 'contracts',
    key: 'contracts',
    name: 'ContractsView',
    label: t('document_title.ContractsView'),
    icon: () => h(IconEdit)
  },
  {
    path: 'downloads',
    key: 'downloads',
    name: 'DownloadsView',
    label: t('document_title.DownloadsView'),
    icon: () => h(IconDownload)
  },
  {
    path: 'organizations',
    key: 'organizations',
    name: 'OrganizationView',
    label: t('document_title.OrganizationView'),
    icon: () => h(IconOrganization)
  },
  {
    path: 'organization/contracts',
    key: 'organization/contracts',
    label: t('document_title.OrganizationContracts'),
    name: 'OrganizationContracts',
    icon: h(IconFile)
  }
])

const activeLink = computed(() => {
  return route?.path.replace('/dashboard/', '')
})


const userPinia = useUser()
const { user } = storeToRefs(userPinia)

const menuList = computed(() => {
  let filtered = []

  if (user.value.role === 'ADMIN') {
    filtered = pages.filter(item =>
      item.path === 'organizations' || item.path === 'organization/contracts'
    )
  } else if (user.value.role === 'DIRECTOR') {
    filtered = pages.filter(item =>
      item.path !== 'organizations' && item.path !== 'organization/contracts'
    )
  } else if (user.value.role === 'OPERATOR') {
    filtered = pages.filter(item =>
      item.path !== 'organizations' && item.path !== 'users' && item.path !== 'organization/contracts'
    )
  } else {
    filtered = pages
  }

  return filtered.map(item => ({
    key: item.key,
    icon: item.icon,
    label: props.collapsed ? '' : item.label,
    path: item.path,
    name: item.name
  }))
})


function handleClickMenu({ item }) {
  const { path, name } = item
  if (name !== route.name) {
    router.push(`/dashboard/${path}`)
  }
}
</script>

<template>
  <div class="sidebar-menu-component">
    <a-menu :items="menuList" mode="inline" :inline-collapsed="props.collapsed" :selectedKeys="[activeLink]"
      @click="handleClickMenu" />

  </div>
</template>

<style lang="scss" scoped>
:deep(.ant-menu-inline-collapsed .ant-menu-item) {
  padding: 0 !important;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    margin-left: 11px;
  }
}
</style>
