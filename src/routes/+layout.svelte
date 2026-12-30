<script lang="ts">
	import './layout.css'
	import icon from '#lib/assets/icon.svg'
	import type { LayoutProps } from './$types'
	import Header from '#lib/components/Header.svelte'

	let { children }: LayoutProps = $props()
</script>

<svelte:head>
	<link rel="icon" href={icon} />
</svelte:head>

<Header/>
<main>{@render children()}</main>
