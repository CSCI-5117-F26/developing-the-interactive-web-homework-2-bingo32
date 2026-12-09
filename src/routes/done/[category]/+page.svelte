<script>
  import Done from "../Done.svelte";
  let { data } = $props();
  let tasks = $derived(data.tasks);
  let category = $derived(data.category);
</script>

<section class="section">
  <div class="container">
    <h1 class="title">Done Tasks</h1>
    <!-- <p class="subtitle">Your friendly task manager!</p> -->
    <a href="/todos" class="button is-info">My Todo Tasks</a>
  </div>
</section>
<div class="columns is-centered">
  <div class="column is-half">
    <div class="tags">
      <span class="tag is-link is-large">
        {category}
      </span>
    </div>
    {#each tasks as task (task._id)}
      <Done {task} />
    {/each}
  </div>
</div>
