<template>
  <form class="mt-4 space-y-4" @submit.prevent="submitForm">
    <!-- Full Name -->
    <div>
      <label for="fullname" class="block text-sm font-medium text-gray-700 mb-1"> Full Name </label>
      <input
        v-model="formData.fullname"
        type="text"
        id="fullname"
        required
        class="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
    </div>

    <!-- Position -->
    <div>
      <label for="position" class="block text-sm font-medium text-gray-700 mb-1"> Position </label>
      <input
        v-model="formData.position"
        type="text"
        id="position"
        required
        class="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
    </div>

    <!-- Age -->
    <div>
      <label for="age" class="block text-sm font-medium text-gray-700 mb-1"> Age </label>
      <input
        v-model="formData.age"
        type="number"
        id="age"
        required
        class="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
    </div>

    <!-- Submit Button -->
    <button
      type="submit"
      class="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
      Edit Employee
    </button>
 
  </form>
</template>

<script setup>
import { ref } from "vue";
const route = useRoute();

const formData = ref({
  fullname: "",
  position: "",
  age: null,
});

const { data, pending, error } = await useFetch(`/api/employees/byid?id=${route.params.id}`);
watchEffect(() => {
  let form = formData.value;
  if (data) {
    form.fullname = data.value.fullname;
    form.position = data.value.position;
    form.age = data.value.age;
  }
});

async function submitForm() {
  try {
    await $fetch(`/api/employees/byid?id=${route.params.id}`, {
      method: "patch",
      body: formData.value,
    });
    alert("Employee updated successfully!");
  } catch (error) {
    console.log(error);
  }
}
</script>
