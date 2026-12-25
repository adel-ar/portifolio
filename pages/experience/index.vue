<template>
    <UtilsTitlepage name="Experience" />

    <Experience :data="data" />
</template>

<script setup>
    const { data, status, error } = await useFetch('/api/experience');
</script>
