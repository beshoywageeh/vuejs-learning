<script setup>
import { ref } from "vue";

const name = ref("John Doe");
const status = ref("pending");
const tasks = ref(["Task 1", "Task 2", "Task 3"]);
const newTask = ref("");

const changeStatus = () => {
    if (status.value === "pending") {
        status.value = "active";
    } else if (status.value === "active") {
        status.value = "inactive";
    } else {
        status.value = "pending";
    }
};
const addTask = () => {
    if (newTask.value.trim() !== "") {
        tasks.value.push(newTask.value);
        newTask.value = "";
    }
};
const removeTask = (task) => {
    tasks.value = tasks.value.filter((t) => t !== task);
};
onMounted(async () => {
  try{
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    const data = await response.json();
    tasks.value = data.map((task) => task.title);
  } catch (error) {
    console.error(error);
  }
});
</script>
<template>
    <h1>Vue Jobs : {{ name }}</h1>
    <p v-if="status === 'active'">Active</p>
    <p v-else-if="status === 'inactive'">Inactive</p>
    <p v-else>pending</p>
    <hr />
    <form @submit.prevent="addTask">
        <input type="text" v-model="newTask" placeholder="New Task" />
        <button type="submit">Add Task</button>
    </form>
    <h3>Tasks</h3>
    <ul>
        <li v-for="task in tasks" :key="task">
            <span>{{ task }}</span>
            <button @click="removeTask(task)">X</button>
        </li>
    </ul>
    <br></br>
    <button @:click="changeStatus">Change Status</button>
</template>
