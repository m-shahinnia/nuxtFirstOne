<template>
  <div class="container mx-auto px-4 py-3 w-[85%]">
    <header class="flex flex-col md:flex-row items-center pb-3 mb-4 border-b border-gray-300">
      <NuxtLink to="/" class="no-underline">
        <span class="text-xl font-medium text-blue-400">Home</span>
      </NuxtLink>

      <nav class="flex mt-2 md:mt-0 md:ml-auto space-x-3">
        <NuxtLink to="/" class="py-2 text-gray-800 no-underline hover:text-gray-600"> Home </NuxtLink>

        <NuxtLink to="/form/add" class="py-2 text-gray-800 no-underline hover:text-gray-600"> Add employee </NuxtLink>
      </nav>
    </header>

    <div>
      <slot />
    </div>
  </div>
</template>
