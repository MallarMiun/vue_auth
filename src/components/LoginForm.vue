<template>
    <form @submit.prevent="loginUser">
        <p v-if="error" class="error">{{ error }}</p>
        <label for="email">E-postadress:</label>
        <input v-model="email" type="email" name="email" id="email">
        <br>
        <label for="password">Lösenord:</label>
        <input v-model="password" type="password">
        <input type="submit" value="Logga in">
    </form>
</template>

<script setup>
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';

    const password = ref("");
    const email = ref("");
    const error = ref(null);
    const router = useRouter();

    const loginUser = async () => {
        const user = {
            email: email.value,
            password: password.value
        };

        const res = await fetch("http://localhost:5000/users/login", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user),
            credentials: "include"
        });

        if(res.ok) {
            error.value = "";
            router.push("/");
        } else {
            error.value = "Fel användarnamn eller lösenord";
        }
    };
</script>

<style scope>
form {
    max-width: 600px;
    width: 80%;
    margin: 0 auto;
}

label {
    font-weight: bold;
    font-size: 1.4em;
    display: block;
}

input[type="email"],
input[type="password"] {
    padding: 0.5em;
    width: 100%;
    display: block;
}

input[type="submit"] {
    max-width: 100px;
    padding: 0.6em;
    margin-top: 1em;
    width: 100%;
    background-color: #42b883;
    color: white;
    text-transform: uppercase;
    border: none;
    border-radius: 5px;
    transition: 0.3s;
    cursor: pointer;
}

input[type="submit"]:hover {
    background-color: #156440;
}

.error {
    color: rgb(236, 14, 14);
    font-size: 1.2em;
    font-weight: bold;
}
</style>
