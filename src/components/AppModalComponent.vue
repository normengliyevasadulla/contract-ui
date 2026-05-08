<script setup>
import useModal from '@/composables/useModal.js'
import useContractKeys from '@/store/contracts.keys.pinia'

const keysStore = useContractKeys()
const { modal, close } = useModal()

function closeAndClear(modalKey) {
  close(modalKey)
  keysStore.contractKeys = []
}

function handleAfterClose() {
  // Qo'shimcha tozalash kerak bo'lsa shu yerda qiling
}
</script>

<template>
  <div>
    <a-modal v-for="item in modal.list" :key="item.props.modalKey" :title="item.title" :width="item.width"
      :open="modal.visible.has(item.props.modalKey)" :closable="item.closable" :centered="true" :footer="false"
      destroy-on-close class="app-modal" @cancel="() => closeAndClear(item.props.modalKey)"
      @afterClose="handleAfterClose">
      <component :is="item.component" v-bind="item.props" v-on="item.emits" />
    </a-modal>
  </div>
</template>