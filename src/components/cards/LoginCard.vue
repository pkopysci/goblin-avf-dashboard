<script setup>
import { ErrorMessage, Field, Form } from 'vee-validate';
import { useRestAuthStore } from '@/stores/restAuthStore';
import CardBase from './CardBase.vue';
import AppButton from '../elements/AppButton.vue';

const restAuthStore = useRestAuthStore()

const onSubmit = (values) => {
    console.log('login.onSubmit()', values)
    restAuthStore.login(values.username, values.password)
}

const validateUsername = (value) => {
    console.log('login.validateInput()', value)
    if (!value) {
        return 'Username is required'
    }

    return true
}

const validatePassword = (value) => {
    console.log('login.validateInput()', value)
    if (!value) {
        return 'Password is required'
    }

    return true
}

</script>
<template>
    <CardBase headerTitle="Authentication Required" headerIcon="fa fa-user" class="width-50" style="max-width: 500px;" id="login">
        <Form @submit="onSubmit" class="flex flex-column gap-40">
            <div class="flex flex-column gap-10">
                <label for="username">Username</label>
                <Field name="username" type="text" :rules="validateUsername"/>
                <ErrorMessage class="alert" name="username" />
            </div>


            <div class="flex flex-column gap-10">
                <label for="password">Password</label>
                <Field name="password" type="password" :rules="validatePassword" />
                <ErrorMessage name="password" class="alert"/>
            </div>
            <div class="flex justify-center width-100">
                <AppButton class="width-25"><i class="fa fa-circle-right"></i> Login</AppButton>
            </div>
        </Form>
    </CardBase>
</template>