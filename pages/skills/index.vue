<template>
    <div class="container-content">
        <UtilsTitlepage name="Skills" />
        <Abilities :data="data" />
    </div>
</template>
<script setup>
    const { data, padding, error } = await useFetch('/api/skills');
</script>
<style scoped>
    .container-content {
        padding: 30px;
    }
</style>
