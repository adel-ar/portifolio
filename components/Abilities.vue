<template>
    <div
        v-for="(abilities, category) in data?.[0]"
        :key="category"
    >
        <UtilsLineHorizontal :txt="category" />
        <div class="abilities">
            <!-- v-if="item.show_on_ability_tree === true" -->
            <CardsCard
                v-for="(item, idx) in abilities"
                :key="idx"
                :style="{ '--bg-img': `url(${processUrlImage(item.image)})` }"
                class="card"
            >
                <p class="txt">{{ item.name }}</p>
            </CardsCard>
        </div>
    </div>
</template>
<script>
    import processUrlImage from '~/utils/processUrlImage';

    export default {
        methods: {
            processUrlImage
        },
        props: {
            data: Array
        }
    };
</script>
<style scoped lang="scss">
    .abilities {
        display: flex;
        flex-wrap: wrap;
        gap: 1em;

        .card {
            min-width: 300px;
            .txt {
                font-size: smaller;
            }
        }
    }
</style>
