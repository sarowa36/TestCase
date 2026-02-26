<template>
    <v-container class="list-container">
        <v-row>
            <v-col cols="12">
                <h1>List</h1>
            </v-col>
            <v-card v-if="items.length > 0" v-for="item in items" class="mx-auto my-12" max-width="374">
                <v-img height="250" :src="item.images.length > 0 ? item.images[0] : ''" cover></v-img>
                <v-card-item>
                    <v-card-title>{{ item.title }}</v-card-title>
                    <v-card-subtitle>
                        <span class="me-1">{{ item.category }}</span>
                    </v-card-subtitle>
                </v-card-item>
                <v-card-text>
                    <v-row class="align-center">
                        <v-rating :model-value="item.rating" color="amber" density="compact" size="small"
                            half-increments readonly></v-rating>

                        <div class="text-grey ms-4">
                            {{ item.rating }} ({{ item.reviews.length }} reviews)
                        </div>
                    </v-row>
                    <div>{{ item.description }}</div>
                </v-card-text>
                <v-divider class="mx-4 mb-1"></v-divider>
                <v-card-title>Price</v-card-title>
                <v-card-text>{{ item.price }} $</v-card-text>
                <v-card-actions>
                    <v-btn color="deep-purple-lighten-2" text="Add to cart" block border></v-btn>
                </v-card-actions>
            </v-card>
        </v-row>
    </v-container>
</template>
<script lang="ts">
import { product } from '../models/product';
export default {
    data() {
        return {
            items: Array<product>(),
        }
    },
    async mounted() {
        this.items = await useApi().getProducts();
    }
    }
</script>