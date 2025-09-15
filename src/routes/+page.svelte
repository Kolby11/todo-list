<script lang="ts">
	import Navbar from '$lib/components/global/navbar.svelte';
	import TaskDashboard from '$lib/components/task/taskDashboard.svelte';

	const pages = [{ title: 'Dashboard', href: '/' }];
</script>

<div class="text-text min-h-screen bg-background">
	<Navbar {pages} />
	<main class="flex min-h-[calc(100vh-4rem)] flex-col">
		<TaskDashboard />
	</main>
</div>
