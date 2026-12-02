<script>
  let { data } = $props();
</script>

<h1>Writing</h1>

{#each data.posts as post}
  <article>
    <h2>
      <a href={`/writing/${post.slug}`}>
        {post.title}
      </a>
    </h2>

    <p>{post.tag}</p>
    <p>{post.date}</p>
  </article>
{/each}