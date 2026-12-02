<script>
	import Newsletter from '../lib/components/newsletter.svelte';
</script>

<div class="home-page">
	<div class="cover-img">
		<h1 class="float-in">Welcome to my garden.</h1>
		<!-- <Footsteps count={8} duration={0.5} gap={0.2} /> -->
		<div class="hover-gif">
			<a href="/writing" class="enter-button">Enter in.</a>
			<img class="still" src="/media/flower.png" alt="Flower" />
			<img class="gif" src="/media/flower.gif" alt="Flower" />
		</div>
	</div>
	<div class="section">
		<div class="about">
			<h2>MORE ABOUT BRENDA...</h2>
			<p>
				Brenda Ross met her husband, Rob, while studying abroad in Kiel, Germany. Eventually, they
				moved to Japan, where she rediscovered her faith in Jesus. They reside in Ithaca, NY, where
				they raised a son and daughter and have enjoyed the companionship of several feline friends.
				Their current cat is Ralphie. She enjoys creating cozy spaces for quiet reflection in her
				home, garden, and on the page.
			</p>
		</div>

		<img class="headshot" src="/media/headshot.jpg" alt="Brenda Ross" />
		<img class="cat" src="/media/cat1.webp" alt="Ralphie the cat" />
	</div>
	<div>
		<Newsletter />
	</div>
</div>

<style>
	.cover-img {
		background:
			linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.4)),
			url('/media/garden-background.jpg') no-repeat center center fixed;
		width: 100vw;

		z-index: 0;
		left: 0;
		padding-top: 40vh;
		padding-bottom: 40vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.hover-gif {
		position: relative;
		display: inline-block;
		height: 80px;
	}

	.hover-gif img {
		display: block;
	}

	.hover-gif .gif {
		opacity: 0;
	}

	.hover-gif:hover .gif {
		opacity: 1;
	}

	.still {
		height: 80px;
	}

	.gif {
		height: 80px;
	}

	.hover-gif:hover .still {
		display: none;
	}

	.section {
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 90vh;
		padding: 100px 20px;
		box-sizing: border-box;
	}

	.about {
		position: relative;
		z-index: 1;

		width: 100%;
		max-width: 700px;
		padding: 60px 80px;

		border-radius: 50px;
		background-color: var(--secondary-accent-color);

		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;

		text-align: center;
	}

	.about h2 {
		margin-top: 0;
	}

	.about p {
		line-height: 1.8;
	}

	.headshot {
		position: absolute;
		z-index: 2;

		width: 300px;
		height: 300px;

		top: 5%;
		right: 10%;

		border-radius: 50%;
		object-fit: cover;
		object-position: right top;
	}

	.cat {
		position: absolute;
		z-index: 2;

		height: 220px;
		width: auto;

		bottom: 5%;
		left: 8%;

		object-fit: contain;
		object-position: left bottom;
	}

	.float-in {
		/* Runs once over 0.8s, decelerating smoothly at the end */
		animation: floatIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
	}

	@keyframes floatIn {
		0% {
			opacity: 0;
			transform: translateY(25px); /* Starts 25px lower */
		}
		100% {
			opacity: 1;
			transform: translateY(0); /* Ends at natural position */
		}
	}

	.enter-button {
		text-decoration: none;
		color: var(--primary-accent-color);
		border-color: var(--primary-accent-color);
		padding: 10px;

		&:hover {
			background-color: var(--primary-accent-color);
			color: var(--secondary-accent-color);
		}
	}
</style>
