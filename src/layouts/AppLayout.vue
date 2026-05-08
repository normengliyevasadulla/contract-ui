<script setup>
import AuthGuardComponent from './components/AuthGuardComponent.vue';
import AppModalComponent from '@/components/AppModalComponent.vue'
</script>

<template>
  <auth-guard-component>
    <router-view />
  </auth-guard-component>
  <app-modal-component />
</template>

<style scoped lang="scss"></style>
