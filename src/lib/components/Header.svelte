<script lang="ts">
	import icon from '#lib/assets/icon_cropped.svg';
	import { resolve } from '$app/paths';
</script>

<header
	class="m-4 flex items-center justify-between rounded-2xl bg-[oklch(18.73%_0.0099_234.39)] p-5 shadow-xl"
>
	<a href={resolve('/')} class="inline-flex items-center gap-3">
		<img src={icon} alt="icon" class="size-10" />
		<span class=" text-2xl text-white">Michael Miller</span>
	</a>

	<nav class="flex gap-2">
		<a href={resolve('/')} class="text-white hover:text-[oklch(82.24%_0.1682_163.46)]">
			Projects
		</a>
		<a href={resolve('/')} class="text-white">About</a>
		<a href={resolve('/')} class="text-white">GitHub</a>
	</nav>
</header>ß
