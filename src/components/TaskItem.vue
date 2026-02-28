<script setup lang="ts">
import {Task} from "../models/Task"
import {useTasks} from "../composables/useTasks";


const props = defineProps<{
    task: Task
}>()
const {toggleTask, deleteTask} = useTasks()

</script>

<template>
<li style="margin:5px">
    {{task.title}}  
    
    
    <span class="actions">
        
        <p :class="['status', task.status === 'Active'? 'active': 'completed']">{{task.status}}</p>
        
        <button @click="()=> deleteTask(task.id)" class="delete">delete</button>
        
        <button @click="()=> toggleTask(task.id)" class="complete">Toggle</button>
    
    </span>
</li>
</template>

<style scoped>
    li {
        display:flex;
        justify-content: space-between;
        align-items: center;
        font-size: 20px;
        text-transform:capitalize;

    }
    .actions {
        display:inline-block
    }
    p.status {
        display:inline-block;
        margin: 0 5px 0 0;
        padding: 5px 15px;
        border-radius: 20px;
        transition: all 0.3s ease;
        color: white;
        background: violet;
        font-size: 13px;
    }
    p.status.completed {
        background: violet;
    }
    p.status.active {
        background: yellowgreen
    }
    button {
       padding: 5px 10px;
       border-radius: 5px;
       color: white;
       font-weight:bold;
       margin:0 3px;
       transition: all 0.3s ease; 
       border:none;
    }
    button.complete {
        background-color: gold;
    }
    button.complete:hover{
        background-color: yellowgreen;
    }
    button.delete {
        background-color: tomato;
    }
    button.delete:hover {
        background-color: red;
    }
</style>