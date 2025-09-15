<script lang="ts">
	import Task from '$lib/components/global/task.svelte';
	import type { Task as TaskType } from '$lib/types/task';

	type ListContainerProps = {
		tasks: TaskType[];
	};

	let { tasks }: ListContainerProps = $props();
</script>

<div>
	{#each tasks as task (task.id)}
		<Task {task} />
	{/each}
</div>
