export default defineEventHandler(async (event) => {
  const q = getQuery(event);

  const data = await $fetch(`http://localhost:3004/employees/${q.id}`);
  return data;
});
