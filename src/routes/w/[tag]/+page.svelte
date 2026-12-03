<script>
	import Card from '$lib/components/card.svelte';
	let { data } = $props();
</script>

<h1>{data.pageTitle}</h1>

{#each data.posts as post}
	<Card {...post} />
{/each}
