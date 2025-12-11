<template>
    <article>
        <h2>{{ product.name }}</h2>
        <p>{{ product.price }} kr</p>
    </article>

</template>

<script setup>
    const props = defineProps({
        product: Object
    });

</script>

<style scoped>
article {
    border: 1px solid #ccc;
    padding: 1em;
    margin: 1em;
    width: 250px;
    text-align: center;
}
</style>