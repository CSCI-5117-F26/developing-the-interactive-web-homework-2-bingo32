<script>
  import { authClient } from "#lib/auth.client.js";
  import { goto } from "$app/navigation";
  const session = authClient.useSession();
  // keeps session
  // if ($session.data) {
  //   goto("todos");
  // }
  let email = $state("");
  let pss = $state("");
  async function sign_in() {
    const res = await authClient.signIn.email({
      email,
      password: pss,
    });
    console.log(res);
    if (res.data) {
      goto("/todos");
    } else {
      alert("Login Failed");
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
          <label class="label">Email</label>
          <div class="control">
            <input class="input" type="text" bind:value={email} />
          </div>
        </div>
        <div class="field">
          <label class="label">Password</label>
          <div class="control">
            <input class="input" type="password" bind:value={pss} />
          </div>
        </div>
        <button onclick={sign_in} class="button is-info">Login</button>
        <a href="/signup" class="button is-info">Sign Up</a>
      </div>
    </article>
  </div>
</div>
