<script lang="ts">
	import * as Dialog from '../ui/dialog';
	import ToggleSlider from '$lib/components/global/toggleSlider.svelte';
	import { Plus as PlusIcon } from '@lucide/svelte';
	import { buttonVariants } from '$lib/components/ui/button/button.svelte';
	import ListContainer from '$lib/components/task/list/listTaskDashboard.svelte';
	import CreateTaskFormDialog from './form/createTaskFormDialog.svelte';
	import { t } from 'svelte-i18n';

	let activeDashboardType: 'list' | 'kanban' = $state('list');

	const dashboardOptions = [
		{ label: 'List', value: 'list' },
		{ label: 'Kanban', value: 'kanban' }
	];

	function handleDashboardChange(value: string) {
		activeDashboardType = value as 'list' | 'kanban';
	}
</script>

<div class="p-6">
	<!-- Dashboard option -->
	<div class="flex items-center justify-end gap-4">
		<CreateTaskFormDialog data={{ form: { name: '', email: '' } }}>
			<Dialog.Trigger class={buttonVariants({ variant: 'default' })}>
				<PlusIcon />
				{$t('task.options.create')}
			</Dialog.Trigger>
		</CreateTaskFormDialog>
		<ToggleSlider
			options={dashboardOptions}
			onChange={handleDashboardChange}
			initialValue={activeDashboardType}
		/>
	</div>
	<!-- Dashboard Content -->
	<div class="mt-2 max-h-full grow rounded-lg border-2 p-4">
		{#if activeDashboardType === 'kanban'}
			<p>Kanban view is under construction.</p>
		{:else}
			<ListContainer
				tasks={[
					{
						id: '1',
						title: 'Sample Task',
						description: 'This is a sample task',
						due_date: new Date(),
						completed: false,
						category: 'work'
					}
				]}
			/>
		{/if}
	</div>
</div>
