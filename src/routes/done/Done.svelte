<script>
  let { task } = $props();
</script>

<article class="message is-success">
  <div class="message-header">
    <p>{task.title}</p>
  </div>
  <div class="message-body">{task.summary}</div>
</article>
