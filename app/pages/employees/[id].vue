<template>
  <h1>Employee by ID</h1>
  <div v-if="pending">loading is here</div>
  <div v-else-if="error">Sorry try again later</div>
  <div v-else>
    <h3>
      <p>full name : {{ data.fullname }}</p>
    </h3>
    <h3>
      <p>Position : {{ data.position }}</p>
    </h3>
    <h3>
      <p>AGE : {{ data.age }}</p>
    </h3>
    <button
      class="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      @click="goToEdit">
      Edit Employees
    </button>
    <button
      class="inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 text-white font-medium hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
      @click="deleteEmployee">
      DELETE Employee
    </button>
  </div>
</template>

<script setup>
const route = useRoute();
const router = useRouter();

const { data, pending, error } = await useFetch(`/api/employees/byid?id=${route.params.id}`);
function goToEdit() {
  router.push(`/form/edit/${route.params.id}`);
}
// delete Employees

async function deleteEmployee() {
  try {
    await $fetch("/api/employees/byid", {
      method: "DELETE",
      body: { id: route.params.id },
    });
    router.push("/");
  } catch (error) {
    console.error("Error deleting employee:", error);
  }
}
</script>
