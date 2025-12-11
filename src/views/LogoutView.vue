<template>

</template>

<script setup>
import { useRouter } from 'vue-router';
import { onBeforeMount } from 'vue';

const router = useRouter();

onBeforeMount(() => {
    logout();
})

const logout = async () => {
    try {
        const res = await fetch("http://localhost:5000/users/logout", {
            credentials: 'include'
        })

        if (res.ok) {
            router.push("/logga-in")
        }

    } catch (error) {
        console.log(error)
    }
};

</script>