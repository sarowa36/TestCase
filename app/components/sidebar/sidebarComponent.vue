<template>
    <v-list-item v-if="auth.isLogged.value" lines="two" :prepend-avatar="user.image" subtitle="Logged+ in"
        :title="user.firstName + ' ' + user.lastName"></v-list-item>
    <v-divider></v-divider>
    <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-home-city" title="index" value="index" to="/"></v-list-item>
        <v-list-item prepend-icon="mdi-list-box" title="list" value="account" to="/list"></v-list-item>
        <v-list-item v-if="auth.isLogged.value" prepend-icon="mdi-location-exit" title="logout" value="logout"
            @click="auth.logout()"></v-list-item>
    </v-list>
    <login-form-component></login-form-component>
</template>
<script>
export default {
    setup() {
        const auth = useAuth();
        const user = auth.user;
        return { user, auth };
    }
}
</script>
