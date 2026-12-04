<script>
	const { title, tags, date, image, slug, prefix = 'writing' } = $props();
</script>

<a class="container" href={`/${prefix}/${slug}`}>
	<img src={`/${image}`} class="image" />
	<div>
		<h2>{title}</h2>
		<h3>{tags.join(', ')}</h3>
		<h3>{new Date(date).toLocaleDateString()}</h3>
	</div>
</a>

<style>
	.container {
		width: 350px;
		height: 400px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.image {
		width: 350px;
		height: 300px;
		object-fit: cover;
	}
</style>
