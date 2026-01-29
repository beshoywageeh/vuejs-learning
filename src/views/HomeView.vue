<script setup>
import Hero from "@/components/Hero.vue";
import HomeCard from "@/components/HomeCard.vue";
import Joblistings from "@/components/Joblistings.vue";
</script>
<template>
    <Hero
        title="Become a Vue Dev"
        description="Find the Vue job that fits your skills and needs"
    />
    <HomeCard />
    <Joblistings :limit="3" :showAll="true" />
</template>
