<script setup lang="ts">
    import TaskItem from './TaskItem.vue';
    import {useTasks} from '../composables/useTasks';
import { computed } from 'vue';


    const {tasks, filter, setFilter, filteredTasks} = useTasks()

    const taskCount = computed(()=>filteredTasks.value.length)

</script>

<template>
 <h2 class="title">Tasks List
    <span class="tasks-count"> {{ taskCount }}</span>
 </h2>

 <div class="filter-actions">
    <button :class="[ filter === 'All'?  'active': '']" @click="setFilter('All')" >all</button>
    <button :class="[ filter === 'Active'? 'active': '']" @click="setFilter('Active')">Active</button>
    <button :class="[ filter === 'Completed'? 'active':'' ]" @click="setFilter('Completed')">Completed</button>
 </div>

 <ul>
    <TaskItem v-for="task in filteredTasks" :key="task.id" :task="task"/>
 </ul>
</template>

<style scoped>
    .title{
        display:flex;
        gap:15px;
        align-items: center;
    }

    .tasks-count {
        background: orange;
        width:20px;
        height:20px;
        font-size: 13px;
        border-radius: 50%;
        display:inline-flex;
        justify-content: center;
        align-items: center;
    }
    .filter-actions {
        display:flex;
        gap: 5px;
    }
    .filter-actions button {
        border:none;
        transition: all 0.3s ease;
        background-color: beige;
        padding: 5px 10px;
        border-radius:5px;
        cursor: pointer;
    }
    
    .filter-actions button.active {
        background-color: paleturquoise

    }
    ul {
        list-style: none;
        padding:0;
        display:flex;
        flex-direction: column;
        gap: 10px;
    }
</style>