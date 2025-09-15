export type TaskCategory = 'work' | 'personal' | 'shopping' | 'others';

export type Task = {
	id: string;
	title: string;
	description?: string;
	due_date?: Date;
	completed: boolean;
	category: TaskCategory;
};
