<script>
	let firstName = $state('');
	let lastName = $state('');
	let email = $state('');
	let agreed = $state(false);
</script>

<section class="newsletter">
	<div class="newsletter-content">
		<h2>Stay in the loop.</h2>

		<p class="description">
			New stories, poems, and occasional musings, delivered straight to your inbox.
		</p>

		<form onsubmit={(e) => e.preventDefault()}>
			<div class="name-fields">
				<div class="field">
					<label for="firstName">First name</label>
					<input
						id="firstName"
						type="text"
						placeholder="Jane"
						bind:value={firstName}
						autocomplete="given-name"
					/>
				</div>

				<div class="field">
					<label for="lastName">Last name</label>
					<input
						id="lastName"
						type="text"
						placeholder="Doe"
						bind:value={lastName}
						autocomplete="family-name"
					/>
				</div>
			</div>

			<div class="field">
				<label for="email">Email address</label>
				<input
					id="email"
					type="email"
					placeholder="jane@example.com"
					bind:value={email}
					autocomplete="email"
				/>
			</div>

			<label class="consent">
				<input type="checkbox" bind:checked={agreed} />
				<span>
					I'd like to receive the newsletter and occasional updates. I can unsubscribe at any time.
				</span>
			</label>

			<button type="submit">
				Subscribe
				<span aria-hidden="true">→</span>
			</button>
		</form>

		<p class="footer-note">No spam, just a little something worth reading.</p>
	</div>

	<div class="decoration" aria-hidden="true">
		<span>✳</span>
	</div>
</section>

<style>
	.newsletter {
		position: relative;
		overflow: hidden;
		width: 100%;
		max-width: 600px;
		margin: 40px auto;
		padding: 48px;
		background: #f4f0e9;
		color: #45433d;
		border: 1px solid #e5ded2;
		border-radius: 4px;
		box-sizing: border-box;
	}

	.newsletter-content {
		position: relative;
		z-index: 1;
	}

	.eyebrow {
		display: block;
		margin-bottom: 14px;
		color: #9b8068;
		font-family: sans-serif;
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.18em;
	}

	h2 {
		margin: 0;
		font-family: Georgia, serif;
		font-size: clamp(2rem, 5vw, 2.8rem);
		font-weight: 400;
		letter-spacing: -0.04em;
	}

	.description {
		max-width: 390px;
		margin: 12px 0 30px;
		color: #77736d;
		font-family: Georgia, serif;
		font-size: 1rem;
		line-height: 1.7;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.name-fields {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.field label {
		font-family: sans-serif;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.04em;
	}

	.field input {
		width: 100%;
		height: 46px;
		padding: 0 13px;
		border: 1px solid #ddd5c9;
		border-radius: 3px;
		outline: none;
		background: #fffefa;
		color: #45433d;
		font-family: sans-serif;
		font-size: 0.9rem;
		box-sizing: border-box;
		transition:
			border-color 0.2s,
			box-shadow 0.2s;
	}

	.field input::placeholder {
		color: #b5aea3;
	}

	.field input:focus {
		border-color: #9b8068;
		box-shadow: 0 0 0 3px rgba(155, 128, 104, 0.12);
	}

	.consent {
		display: flex;
		align-items: flex-start;
		gap: 10px;
		color: #77736d;
		font-family: sans-serif;
		font-size: 0.78rem;
		line-height: 1.6;
		cursor: pointer;
	}

	.consent input {
		flex-shrink: 0;
		width: 16px;
		height: 16px;
		margin: 2px 0 0;
		accent-color: #9b8068;
		cursor: pointer;
	}

	button {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
		padding: 15px 20px;
		border: none;
		border-radius: 3px;
		background: #746553;
		color: #fffefa;
		font-family: sans-serif;
		font-size: 0.85rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		cursor: pointer;
		transition:
			background 0.2s,
			transform 0.2s;
	}

	button:hover {
		background: #5e5142;
	}

	button:active {
		transform: translateY(1px);
	}

	button span {
		font-size: 1.2rem;
		transition: transform 0.2s;
	}

	button:hover span {
		transform: translateX(4px);
	}

	.footer-note {
		margin: 20px 0 0;
		color: #a49b8e;
		font-family: Georgia, serif;
		font-size: 0.8rem;
		font-style: italic;
		text-align: center;
	}

	.decoration {
		position: absolute;
		top: 18px;
		right: 25px;
		color: rgba(155, 128, 104, 0.12);
		font-size: 110px;
		line-height: 1;
		transform: rotate(-15deg);
		pointer-events: none;
	}

	@media (max-width: 480px) {
		.newsletter {
			padding: 32px 22px;
		}

		.name-fields {
			grid-template-columns: 1fr;
		}
	}
</style>
