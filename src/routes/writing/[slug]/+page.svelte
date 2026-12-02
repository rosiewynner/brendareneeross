<script>
  let { data } = $props();
</script>

<article>
  <h1>{data.post.title}</h1>

  <p>{data.post.tag}</p>
  <p>{data.post.date}</p>

  <div class="post-content">
    {@html data.post.html}
  </div>
</article>