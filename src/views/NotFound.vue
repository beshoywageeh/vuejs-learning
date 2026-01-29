<script setup>
import { RouterLink } from "vue-router";
</script>
<template>
    <div class="flex flex-col items-center justify-center h-screen">
        <img
            src="@/assets/img/logo.png"
            alt="Logo"
            class="w-48 h-48 mb-8"
        />
        <h1 class="text-4xl font-bold mb-4">Page Not Found</h1>
        <p class="text-lg mb-8">
            The page you are looking for does not exist.
        </p>
        <RouterLink
            to="/"
            class="bg-green-900 hover:bg-green-800 text-white rounded-md px-4 py-2"
            >Go Back Home</RouterLink
        >
    </div>
</template>
