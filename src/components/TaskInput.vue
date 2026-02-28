<script setup lang="ts">
import {ref} from 'vue'
import {useTasks} from "../composables/useTasks";
const title = ref('')
const {addTask} = useTasks()

function handleSubmit(){
    if (!title.value.trim()) return

  addTask(title.value)
  title.value = ''
}
</script>

<template>
<form action="" @submit.prevent="handleSubmit()">
<input type="text" placeholder="Add task title" v-model="title"/>
<button :class="['add-task', title===''? 'disabled': '']" :disabled="!title.trim()">Add Task</button>

</form>

</template>

<style scoped>
.add-task {
    border:none;
    background-color: rgb(32, 92, 244);
    margin-left: 20px;
    padding: 5px 10px;
    border-radius: 5px;
    color: white;
    cursor:pointer
}
.add-task:disbaled {
    background-color: rgb(75, 120, 231);
    cursor:not-allowed;
}
input {
    padding: 5px 10px;
    border-radius: 5px;
    outline:none;
    border: 1px solid black;
    transition: all 0.3s ease;
}
input:hover {
    border-color: rgb(32, 92, 244);
}

</style>