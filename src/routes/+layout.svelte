<script>
	import Header from '$lib/components/header.svelte';
	import Footer from '$lib/components/footer.svelte';

	let { children } = $props();
</script>

<div class="layout">
	<Header />
	<div class="page">
		{@render children?.()}
	</div>
	<Footer />
</div>

<style>
	.layout {
		/* position: fixed;
		background: linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.4)), url('/media/garden-background.jpg') no-repeat center center fixed;
		width: 100%;
		height: 100%;

		z-index: 0;
		left: 0; */
	}

	.page {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
</style>
