<template>
    <header>
        <div class="header-wrapper">
            <h1>Vue Demo</h1>
            <nav>
                <ul>
                    <li>
                        <RouterLink to="/">Produkter</RouterLink>
                    </li>
                    <li>
                        <RouterLink to="/logga-in">Logga in</RouterLink>
                    </li>
                    <li>
                        <RouterLink to="/logga-ut">Logga ut</RouterLink>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
</template>

<script setup>
import { RouterLink } from 'vue-router';

</script>

<style scoped>
header {
    background: #42b883;
    color: white;
    padding: 10px 20px;
}


.header-wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 900px;
    margin: auto;
}


ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    gap: 15px;
    font-size: 1.2em;
}


a {
    color: white;
    text-decoration: none;
}

a:hover {
    text-decoration: underline;
}

.router-link-active {
    text-decoration: underline;
}
</style>