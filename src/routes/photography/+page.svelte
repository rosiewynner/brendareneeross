<script>
	let { data } = $props();

	function getRandomInt(min, max) {
		min = Math.ceil(min);
		max = Math.floor(max);
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}
</script>

<div class="page-container">
	<h1 class="page-title">Photos</h1>
	<div class="sidebar left"></div>
	<div class="sidebar right"></div>

	<div class="grid">
		{#each data.photos as photo, i}
			{#if (i + 1) % 6 === 0}
				<div
					class="item-container"
					style={`--rotate: ${getRandomInt(-5, 5)}deg; --move-x: ${getRandomInt(-5, 5)}px; --move-y: ${getRandomInt(-5, 5)}px;`}
				>
					<img class="item-left-border" src="/media/scrapbook.png" />
					<img class="item" src={`/${photo.image}`} />
				</div>
			{:else if (i + 1) % 4 === 0}
				<div
					class="item-container"
					style={`--rotate: ${getRandomInt(-5, 5)}deg; --move-x: ${getRandomInt(-5, 5)}px; --move-y: ${getRandomInt(-5, 5)}px;`}
				>
					<img class="item-left-border" src="/media/scrapbook2.png" />
					<img class="item" src={`/${photo.image}`} />
				</div>
			{:else if (i + 1) % 2 === 0}
				<div
					class="item-container"
					style={`--rotate: ${getRandomInt(-5, 5)}deg; --move-x: ${getRandomInt(-5, 5)}px; --move-y: ${getRandomInt(-5, 5)}px;`}
				>
					<img class="item-left-border" src="/media/scrapbook3.png" />
					<img class="item" src={`/${photo.image}`} />
				</div>
			{:else}
				<img
					class="item"
					src={`/${photo.image}`}
					style={`--rotate: ${getRandomInt(-5, 5)}deg; --move-x: ${getRandomInt(-5, 5)}px; --move-y: ${getRandomInt(-5, 5)}px;`}
				/>
			{/if}
		{/each}
	</div>
</div>

<style>
	.page-container {
		display: flex;
		align-items: center;
		flex-direction: column;
		min-height: 100vh;
		position: relative;
	}

	.page-title {
		padding-top: 40px;
	}

	.item-container {
		position: relative;
		height: 300px;
		transition: transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1);
	}

	.item-container:hover {
		transform: translate(var(--move-x), var(--move-y)) rotate(var(--rotate));
	}

	.item {
		height: 300px;
		z-index: 1;
		transition: transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1);
		filter: drop-shadow(5px 5px 1px rgba(0, 0, 0, 0.5));
	}

	.item:hover {
		transform: translate(var(--move-x), var(--move-y)) rotate(var(--rotate));
	}

	.item-container .item {
		top: 15px;
		left: 15px;
		position: absolute;
		max-height: 300px;
		max-width: 300px;
		object-fit: contain;
	}

	.item-left-border {
		height: 300px;
		width: 300px;
		object-fit: cover;
		filter: drop-shadow(3px 3px 1px rgba(0, 0, 0, 0.5));
	}

	.grid {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		padding-left: 150px;
		padding-right: 150px;
		padding-top: 50px;
		padding-bottom: 50px;
		align-items: center;
		justify-content: center;
		gap: 40px;
	}

	.border_item {
		position: absolute;
		top: 400px;
		left: 70px;
		width: 100px;
	}

	.border_item_2 {
		position: absolute;
		top: 300px;
		right: 70px;
		width: 100px;
	}

	.border_item_3 {
		position: absolute;
		top: 850px;
		left: 50px;
		width: 100px;
	}

	.border_item_4 {
		position: absolute;
		top: 800px;
		right: 50px;
		width: 100px;
	}

	.border_item_5 {
		position: absolute;
		top: 1100px;
		left: 70px;
		width: 100px;
	}

	.border_item_6 {
		position: absolute;
		top: 1180px;
		right: 84px;
		width: 110px;
	}

	.border_item_7 {
		position: absolute;
		top: 1500px;
		right: 80px;
		width: 80px;
	}

	.border_item_8 {
		position: absolute;
		top: 1750px;
		left: 80px;
		width: 120px;
	}

	.border_item_9 {
		position: absolute;
		top: 1400px;
		left: 80px;
		width: 80px;
	}

	.sidebar {
		position: absolute;
		width: 100px;
		top: 100px;
		bottom: 100px;
		background-repeat: repeat-y;
		background-position: top left;
	}

	.left {
		left: 50px;
		background-image: url('/media/sidebar.png');
	}
	.right {
		right: 50px;
		background-image: url('/media/sidebar-right.png');
	}
</style>
