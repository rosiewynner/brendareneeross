<script>
	import Card from '$lib/components/card.svelte';
	let { data } = $props();
</script>

<h1 class="page-title">{data.pageTitle}</h1>

<div class="grid">
	{#each data.posts as post}
		<Card {...post} prefix="blog" />
	{/each}
</div>

<style>
	.page-title {
		padding-top: 40px;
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
