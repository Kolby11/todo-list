<script lang="ts">
	import Task from '$lib/components/global/task.svelte';
	import type { Task as TaskType } from '$lib/types/task';
	import EditTaskFormDialog from '../form/editTaskFormDialog.svelte';

	type ListContainerProps = {
		tasks: TaskType[];
	};

	let { tasks }: ListContainerProps = $props();
</script>

<ul>
	<EditTaskFormDialog data={{ form: { name: '', email: '' } }}>
		{#each tasks as task (task.id)}
			<li>
				<Task {task} />
			</li>
		{/each}
	</EditTaskFormDialog>
</ul>
