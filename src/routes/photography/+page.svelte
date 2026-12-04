<script>
	let { data } = $props();
</script>

<h1 class="page-title">Photos</h1>

<div class="grid">
	{#each data.photos as photo}
		<img class="gallery-item" src={`/${photo.image}`} />
	{/each}
</div>

<style>
	.page-title {
		padding-top: 40px;
	}
	.gallery-item {
		height: 300px;
	}
	.grid {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		padding: 40px;
		align-items: center;
		justify-content: center;
		gap: 40px;
	}
</style>
