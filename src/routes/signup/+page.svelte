<script>
  // from signup-form.svelte
  import { authClient } from "#lib/auth.client.js";
  import { goto } from "$app/navigation";
  const session = authClient.useSession();
  // if ($session.data) {
  //   goto("todos");
  // }
  let name = $state("");
  let email = $state("");
  let pss1 = $state("");
  let pss2 = $state("");

  async function signup() {
    if (pss1 == pss2) {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password: pss1,
      });
      if (data) {
        goto("/todos");
      } else {
        alert(JSON.stringify(error.message, null, 2));
      }
    } else {
      alert("passwords do not match");
    }
  }
</script>

<section class="section">
  <div class="container">
    <h1 class="title">Welcome!</h1>
    <p class="subtitle">Your friendly task manger app</p>
  </div>
</section>
<div class="columns is-centered">
  <div class="column is-half">
    <article class="message is-info">
      <div class="message-header"></div>
      <div class="message-body">
        <div class="field">
          <label class="label">Full Name</label>
          <div class="control">
            <input class="input" type="text" maxlength="20" bind:value={name} />
          </div>
        </div>
        <div class="field">
          <label class="label">Email</label>
          <div class="control">
            <input class="input" type="email" bind:value={email} />
          </div>
        </div>
        <div class="field">
          <label class="label">Password</label>
          <div class="control">
            <input class="input" type="password" bind:value={pss1} />
          </div>
        </div>
        <div class="field">
          <label class="label">Confirm Password</label>
          <div class="control">
            <input class="input" type="password" bind:value={pss2} />
          </div>
        </div>
        <button onclick={signup} class="button is-info">Signup</button>
        <a class="button is-info" href="/">Login</a>
      </div>
    </article>
  </div>
</div>
