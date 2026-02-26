<template>
    <v-app>
        <v-layout>
            <v-navigation-drawer location="right" permanent>
                <SidebarComponent></SidebarComponent>
            </v-navigation-drawer>
            <v-main>
                <NuxtPage />
            </v-main>
        </v-layout>
    </v-app>
</template>