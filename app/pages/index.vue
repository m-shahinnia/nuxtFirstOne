<template>
  <template>
    <h1 class="text-2xl font-semibold mb-4">Employees:</h1>

    <div v-if="pending" class="text-gray-500">Loading...</div>

    <div v-else-if="error" class="text-red-600">Error: {{ error.message }}</div>

    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <div v-for="employee in employees" :key="employee.id" class="bg-white border border-gray-200 rounded-lg shadow-sm">
        <div class="p-4">
          <h3 class="text-lg font-semibold mb-2">
            {{ employee.fullname }}
          </h3>

          <hr class="my-2 border-gray-200" />

          <p class="text-gray-700">
            {{ employee.position }}
          </p>

          <p class="text-gray-700 mb-3">
            {{ employee.age }}
          </p>

          <NuxtLink
            :to="`/employees/${employee.id}`"
            class="inline-block px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition">
            Details
          </NuxtLink>
        </div>
      </div>
    </div>
  </template>
</template>

<script setup>
const { data: employees, pending, error } = await useFetch("/api/employees");

</script>

<style></style>
