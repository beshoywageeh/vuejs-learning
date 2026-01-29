<script setup>
import { RouterLink } from "vue-router";
</script>
<template>
    <div class="flex justify-start my-4">
        <RouterLink :to="`/jobs`" class="text-green-900 px-4 py-2"
            ><i class="pi pi-arrow-left"></i> Back To Jobs</RouterLink
        >
    </div>
</template>
