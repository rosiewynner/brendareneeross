<script>
	import { page } from '$app/state';

	let menuOpen = $state(false);
	let dropdownOpen = $state(false);

	let navigationElement;
	let dropdownElement;

	const links = [
		{ label: 'Home', href: '/' },
		{ label: 'About', href: '/about' },
		{
			label: 'Writing',
			children: [
				{ label: 'All Writing', href: '/writing' },
				{ label: 'Short Stories', href: '/w/short-stories' },
				{ label: 'Poems', href: '/w/poems' },
				{ label: 'Devotion', href: '/w/devotions' },
				{ label: 'For Children', href: '/w/for-children' },
				{ label: 'Prayers', href: '/w/prayers' },
				{ label: 'Vignette', href: '/w/vignettes' }
			]
		},
		{ label: 'Photography', href: '/photography' },
		{ label: 'Blog', href: '/blog' },
		{ label: 'Contact', href: '/#contact' }
	];

	function isActive(href) {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	}

	function isLinkActive(link) {
		if (link.href) return isActive(link.href);

		return link.children?.some((child) => isActive(child.href)) ?? false;
	}

	function closeMenus() {
		menuOpen = false;
		dropdownOpen = false;
	}

	function handleKeydown(e) {
		if (e.key === 'Escape') {
			closeMenus();
		}
	}

	function handleOutsideClick(e) {
		if (!navigationElement?.contains(e.target)) {
			closeMenus();
		}
	}

	function handleFocusOut(e) {
		if (!dropdownElement?.contains(e.relatedTarget)) {
			// TODO: FIX
			// dropdownOpen = false;
		}
	}
</script>

<svelte:window
	// onkeydown={handleKeydown}
	// onclick={handleOutsideClick}
/>

<header class:expanded={dropdownOpen} class="site-header">
	<nav bind:this={navigationElement} class="navigation" aria-label="Main navigation">
		<a class="brand" href="/" onclick={closeMenus}>
			<span class="brand-name">Brenda Renee Ross</span>
		</a>

		<div class:open={menuOpen} class="nav-links-container">
			<div class="nav-links">
				{#each links as link}
					{#if link.children}
						<div bind:this={dropdownElement} class="nav-dropdown" onfocusout={handleFocusOut}>
							<button
								class:active={isLinkActive(link)}
								class="dropdown-toggle"
								aria-expanded={dropdownOpen}
								aria-haspopup="true"
								aria-controls="writing-dropdown"
								onclick={() => (dropdownOpen = !dropdownOpen)}
							>
								{link.label}
								{#if dropdownOpen}
									<img src="/media/chevron-up.svg" alt="" class="dropdown-arrow" />
								{:else}
									<img src="/media/chevron-down.svg" alt="" class="dropdown-arrow" />
								{/if}
							</button>
						</div>
					{:else}
						<a
							href={link.href}
							class:active={isActive(link.href)}
							aria-current={isActive(link.href) ? 'page' : undefined}
							onclick={closeMenus}
						>
							{link.label}
						</a>
					{/if}
				{/each}
			</div>
		</div>
	</nav>

	{#if dropdownOpen}
		<div class="dropdown-panel">
			<div class="dropdown-inner">
				{#each links.find((link) => link.children)?.children ?? [] as child}
					<a
						href={child.href}
						class:active={isActive(child.href)}
						aria-current={isActive(child.href) ? 'page' : undefined}
						onclick={closeMenus}
					>
						{child.label}
					</a>
				{/each}
			</div>
		</div>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 100;
		width: 100%;
		background: var(--header-background-color);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid #e9e5df;
	}

	.navigation {
		max-width: 1200px;
		min-height: 88px;
		margin: 0 auto;
		padding: 0 40px;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.brand {
		display: flex;
		flex-direction: column;
		gap: 3px;
		text-decoration: none;
		color: var(--primary-accent-color);
	}

	.brand-name {
		font-family: Georgia, serif;
		font-size: 1.65rem;
		letter-spacing: -0.04em;
	}

	/* Navigation links */

	.nav-links-container {
		display: flex;
		align-items: center;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 38px;
	}

	.nav-links > a,
	.dropdown-toggle {
		position: relative;
		padding: 8px 0;
		color: #77736d;
		text-decoration: none;
		font-family: sans-serif;
		font-size: 0.85rem;
		letter-spacing: 0.04em;
		transition: color 0.2s ease;
	}

	.nav-links > a:hover,
	.nav-links > a.active,
	.dropdown-toggle:hover,
	.dropdown-toggle.active {
		color: #35352f;
	}

	.nav-links > a::after,
	.dropdown-toggle::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		width: 0;
		height: 1px;
		background: #9b8068;
		transition: width 0.25s ease;
	}

	.nav-links > a:hover::after,
	.nav-links > a.active::after,
	.dropdown-toggle:hover::after,
	.dropdown-toggle.active::after {
		width: 100%;
	}

	/* Dropdown trigger */

	.nav-dropdown {
		position: static;
	}

	.dropdown-toggle {
		display: flex;
		align-items: center;
		gap: 7px;
		border: none;
		background: transparent;
		cursor: pointer;
	}

	.dropdown-arrow {
		height: 0.8rem;
		transition: transform 0.2s ease;
	}

	/* Full-width expanding dropdown */
	.dropdown-panel {
		width: 100%;
		background: var(--header-background-color);
		backdrop-filter: blur(12px);
		padding: 0 40px 28px;
		box-sizing: border-box;
		animation: dropdown-in 0.2s ease;
		position: absolute;
	}

	.dropdown-inner {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 16px;
		padding-right: 40px;
		box-sizing: border-box;
	}

	.dropdown-inner a {
		color: #77736d;
		font-family: sans-serif;
		font-size: 0.85rem;
		letter-spacing: 0.04em;
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.dropdown-inner a:hover,
	.dropdown-inner a.active {
		color: #35352f;
	}

	@keyframes dropdown-in {
		from {
			opacity: 0;
			transform: translateY(-5px);
		}

		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* Mobile */

	@media (max-width: 700px) {
		.navigation {
			min-height: 72px;
			padding: 0 22px;
		}

		.nav-links-container {
			position: absolute;
			top: 100%;
			left: 0;
			right: 0;
			display: none;
			background: var(--header-background-color);
			padding: 12px 22px;
			border-bottom: 1px solid #e9e5df;
		}

		.nav-links-container.open {
			display: flex;
		}

		.nav-links {
			width: 100%;
			flex-direction: column;
			align-items: stretch;
			gap: 0;
		}

		.nav-links > a,
		.dropdown-toggle {
			width: 100%;
			box-sizing: border-box;
			padding: 14px 0;
			border-bottom: 1px solid #f0ede8;
			text-align: left;
		}

		.nav-dropdown {
			width: 100%;
		}

		.dropdown-toggle {
			justify-content: space-between;
		}

		.dropdown-panel {
			padding: 8px 22px 24px;
		}

		.dropdown-inner {
			align-items: flex-start;
			padding: 0 15px;
			gap: 16px;
		}
	}
</style>
