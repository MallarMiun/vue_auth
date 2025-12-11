<template>
    <h2>Produktsida</h2>
    <div class="container">
        <Product v-for="product in products" :product="product" :key="product._id" />
    </div>
</template>

<script setup>
import Product from '@/components/Product.vue';
import { ref, onMounted } from 'vue';

const products = ref([]);

onMounted(() => {
    fetchProducts();
})

const fetchProducts = async () => {
    try {
        const res = await fetch("http://localhost:5000/products", {
            headers: {
                "Accept": "application/json"
            },
            credentials: "include"
        })
        if (res.ok) {
            const data = await res.json()
            products.value = data;
        }
    } catch (error) {
        console.log(error)
    }
}

</script>

<style>
h2 {
    text-align: center;
    font-size: 2em;
}

.container {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
}
</style>