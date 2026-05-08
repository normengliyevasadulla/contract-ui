<script setup>
import { reactive, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { debounce } from '@/utils/helpers/index.js'
import useModal from '@/composables/useModal.js'
import useQueryParams from '@/composables/useQueryParams.js'
import useUser from '@/store/user.pinia.js'
import IconPlus from '@/components/icons/solid/IconPlus.vue'
import useUIStore from '@/store/elements.size.pinia'
import UserFormComponent from './form/UserFormComponent.vue'

const responsive = useUIStore()
responsive.initResizeListener()
const { t } = useI18n()
const { open } = useModal()
const { setQueries, getQueries } = useQueryParams()
const userPinia = useUser()
const { user } = storeToRefs(userPinia)
const selectedStatus = ref(getQueries().status)
const roleSelectValue = ref(getQueries().role)

const statuses = reactive([
  {
    label: t('ACTIVE'),
    value: 'ACTIVE'
  },
  {
    label: t('IN_ACTIVE'),
    value: 'INACTIVE'
  }
])

const roles = reactive([
  {
    label: t("OPERATOR"),
    value: "OPERATOR"
  },
  {
    label: t("DIRECTOR"),
    value: "DIRECTOR"
  }
])

function handleChangeStatus(value) {
  setQueries({
    page: 1,
    status: value?.trim() || undefined
  })
}

function changeRoleFilter(value) {
  setQueries({
    page: 1,
    role: value?.trim() || undefined
  })
}

const handleSearch = debounce(({ target }) => {
  setQueries({
    page: 1,
    fullName: target.value?.trim() || undefined
  })
}, 500)

function createUser() {
  open({
    title: t('UserView.create'),
    closable: true,
    width: '600px',
    component: shallowRef(UserFormComponent),
  })
}
</script>

<template>
  <div class="filters-father flex gap-2">
    <div class="filters flex justify-center items-center gap-2">
      <a-input :placeholder="t('SEARCH')" allow-clear class="input" :size="responsive.size" @input="handleSearch" />

      <a-select :dropdownAlign="{ points: ['tr', 'br'] }" :getPopupContainer="trigger => trigger.parentNode"
        class="filter-select" v-model:value="selectedStatus" :options="statuses" :placeholder="t('SELECT_STATUS')"
        allow-clear :size="responsive.size" @change="handleChangeStatus" />

      <a-select v-model:value="roleSelectValue" @change="changeRoleFilter" allow-clear :options="roles" size="large"
        style="width: 180px;" :placeholder="t('UserView.filterbyRole')" :dropdownAlign="{ points: ['tr', 'br'] }"
        :getPopupContainer="trigger => trigger.parentNode" />
    </div>

    <a-button class="create-btn shadow-none" v-if="user.role !== 'OPERATOR'" :size="responsive.size" type="primary"
      @click="createUser">
      <template #icon>
        <IconPlus class="text-lg" />
      </template>
      {{ t('ADD') }}
    </a-button>
  </div>
</template>

<style lang="scss" scoped>
.input,
.filter-select {
  width: 180px;
}

@media (max-width: 480px) {
  .filters-father {
    width: 100%;
    display: flex;
    gap: 10px;
  }

  :deep(.create-btn span:not(.anticon)) {
    display: none;
  }

  .filters {
    width: 100%;
  }

  .input,
  .filter-select {
    width: 50%;
  }
}
</style>