<script>
	let { data } = $props();
	let { title, tag, date, html, image } = data.post;
</script>

<img src={`/${image}`} class="image" />

<article class="article">
	<h1>{title}</h1>

	<p>{tag}</p>
	<p>{new Date(date).toLocaleDateString()}</p>

	<div class="post-content">
		{@html html}
	</div>
</article>

<style>
	.image {
		width: 100%;
		height: 300px;
		object-fit: cover;
	}

	.article {
		padding-top: 40px;
		padding-left: 10%;
		padding-right: 10%;
		padding-bottom: 100px;
	}
</style>
