<script setup>
import { useRouter, useRoute } from 'vue-router'
import { onBeforeMount } from 'vue'
import useUser from '@/store/user.pinia.js'

const router = useRouter()
const route = useRoute()
const { user, getUserMe } = useUser()

async function checkAccess() {
    try {
        const token = localStorage.getItem("access_token")
        
        if (!token && !route.path.includes("auth")) {
            return router.replace({ name: "AuthView" })
        } else if (!!token) {
            if (!route.path.includes("dashboard")) {
                return router.replace({ name: "DashboardView" })
            }
            const role = await getUserMe()
            if (route.meta?.roles && !route.meta.roles.includes(role)) {
                return router.replace({ name: "PageNotFound" })
            }
        }
    } catch (error) {
        console.error(error);
    }
}

onBeforeMount(() => {
    checkAccess()
})

</script>

<template>
    <slot />
</template>
