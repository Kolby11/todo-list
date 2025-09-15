<script lang="ts">
	import * as Dialog from '../ui/dialog';
	import type { Task } from '$lib/types/task';
	import { Trash as TrashIcon, Pencil as PencilIcon } from '@lucide/svelte';
	import { buttonVariants } from '../ui/button';

	type TaskProps = {
		task: Task;
	};

	let { task }: TaskProps = $props();

	let formattedDate = $derived(
		task.due_date?.toLocaleDateString('sk-SK', {
			month: '2-digit',
			day: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		}) || ''
	);
</script>

<div>
	<h3 class="text-lg font-semibold">
		{task.title} - {formattedDate}
	</h3>
	<div class="flex justify-between">
		<div>
			<p>{task.description}</p>
			<p>Category: {task.category}</p>
			<p>Completed: {task.completed ? 'Yes' : 'No'}</p>
		</div>
		<div>
			<Dialog.Trigger class={buttonVariants({ variant: 'outline' })}>
				<PencilIcon />
			</Dialog.Trigger>
			<button class={buttonVariants({ variant: 'destructive' })}><TrashIcon /></button>
		</div>
	</div>
</div>
