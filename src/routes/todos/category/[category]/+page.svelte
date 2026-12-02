<script>
  import AddTask from "#lib/components/AddTask.svelte";
  import Todo from "#lib/components/Todo.svelte";
  let { data } = $props();
  let tasks = $derived(data.tasks);
  let category = $derived(data.category);
</script>

<section class="section">
  <div class="container">
    <h1 class="title">Todo Tasks</h1>
    <!-- <p class="subtitle"></p> -->
    <a href="/todos" class="button is-info">My Tasks</a>
  </div>
</section>

<div class="columns is-centered">
  <div class="column is-half">
    <div class="tags">
      <span class="tag is-link is-large">
        {category}
      </span>
    </div>
    <AddTask {category} />
    {#each tasks as task (task._id)}
      <Todo {task} />
    {/each}
  </div>
</div>
