<script>
  import { refreshAll } from "$app/navigation";
  import AddTask from "../../lib/components/AddTask.svelte";
  import Todo from "../../lib/components/Todo.svelte";
  let { data } = $props();
  let tasks = $derived(data.tasks);
  let categories = $derived(data.categories);
  let newCategory = $state("");
  async function remove(categoryName) {
    const response = await fetch(
      `/api/categories/delete?category=${categoryName}`,
      { method: "DELETE" },
    );
    const completed = await response.json();
    if (completed) {
      await refreshAll();
    }
  }
  async function add(newCategory) {
    if (!newCategory) {
      alert("Please enter a non empy category");
      return;
    }
    const response = await fetch("/api/categories/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category: newCategory }),
    });
    const completed = await response.json();
    if (completed) {
      await refreshAll();
    }
  }
</script>

<section class="section">
  <div class="container">
    <h1 class="title">Todo Tasks</h1>
    <!-- <p class="subtitle"></p> -->
    <a href="/done" class="button is-success">My Done Tasks</a>
  </div>
</section>

<div class="columns is-centered">
  <div class="column is-half">
    <div class="tags">
      {#each categories as category (category._id)}
        <span class="tag is-link is-large">
          <a href="/todos/{category.name}" style="color: white;">
            {category.name}
          </a>
          <button onclick={() => remove(category.name)} class="delete"></button>
        </span>
      {/each}
      <div class="field is-grouped">
        <p class="control is-expanded">
          <input
            class="input"
            bind:value={newCategory}
            type="text"
            placeholder="New Category"
            required
          />
        </p>
        <p class="control">
          <button onclick={() => add(newCategory)} class="button is-link">
            Add
          </button>
        </p>
      </div>
    </div>
    <AddTask />
    <br />
    {#each tasks as task (task._id)}
      <Todo {task} />
    {/each}
  </div>
</div>
