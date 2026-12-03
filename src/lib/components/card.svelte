<script>
	const { title, tag, date, image, slug } = $props();
</script>

<a class="container" href={`/writing/${slug}`}>
	<img src={image} class="image" />
	<div>
		<h2>{title}</h2>
		<h3>{tag}</h3>
		<h3>{new Date(date).toLocaleDateString()}</h3>
	</div>
</a>

<style>
	.container {
		width: 400px;
		height: 400px;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.image {
		width: 300px;
		height: 300px;
		object-fit: cover;
	}
</style>
