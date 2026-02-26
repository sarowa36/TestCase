<template>
    <v-form ref="form" v-if="!auth.isLogged.value">
        <v-container>
            <v-row>
                <v-alert v-if="message" :text="message" title="Error" type="error"></v-alert>
                <v-col cols="12">
                    <v-text-field v-model="formParams.username" :counter="3" :rules="formRules" label="username"
                        ref="username" required></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-text-field v-model="formParams.password" :counter="3" :rules="formRules" label="Password"
                        ref="password" required></v-text-field>
                </v-col>
                <v-col cols="12">
                    <v-btn @click="submit">Submit</v-btn>
                </v-col>
            </v-row>
        </v-container>
    </v-form>
    <element v-if="auth.isLogged.value">
    <v-btn @click="makeInvalidAccessToken">Make invalid AccessToken</v-btn> 
    <v-btn @click="makeInvalidRefreshToken">Make invalid RefreshToken</v-btn> 
    <v-btn @click="refreshToken">Test Token Refresh Mechanism</v-btn>
    </element>
</template>
<script>
export default {
    setup() {
        const auth = useAuth();
        return { auth };
    },
    data() {
        return {
            formParams: {
                username: "emilys",
                password: "emilyspass",
            },
            formRules: [
                value => {
                    if (value) return true
                    return 'This field is required.'
                },
                value => {
                    if (value?.length >= 3) return true
                    return 'This field must be greater than 3 characters.'
                },
            ],
            validArray: [],
            message: "",
        }
    },
    methods: {
        async submit() {
            if ((await this.$refs.form.validate()).valid) {
              this.message = await this.auth.login({
                    username: this.formParams.username,
                    password: this.formParams.password,
                    expiresInMins:1
                })
            }
        },
        async refreshToken() {
             await this.auth.testTokenRefreshMechanism();
        },
        async makeInvalidAccessToken(){
            this.auth.accessToken.value="invalid token"
        },
        async makeInvalidRefreshToken(){
            this.makeInvalidAccessToken();
            useCookie("refreshToken").value="invalid token";
        }
    }
}
</script>