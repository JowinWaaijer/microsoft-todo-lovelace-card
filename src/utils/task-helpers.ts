import type { TodoItem } from '../types';

/**
 * Check if a date is overdue (before today)
 */
export function isOverdue(dueDate: string | undefined): boolean {
  if (!dueDate) return false;

  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return due < today;
}

/**
 * Check if a date is today
 */
export function isToday(dueDate: string | undefined): boolean {
  if (!dueDate) return false;

  const due = new Date(dueDate);
  const today = new Date();

  return (
    due.getDate() === today.getDate() &&
    due.getMonth() === today.getMonth() &&
    due.getFullYear() === today.getFullYear()
  );
}

/**
 * Format a due date for display
 */
export function formatDueDate(dueDate: string | undefined, language = 'en'): string {
  if (!dueDate) return '';

  const due = new Date(dueDate);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  // Check if it's today
  if (isToday(dueDate)) {
    return 'Today';
  }

  // Check if it's tomorrow
  if (
    due.getDate() === tomorrow.getDate() &&
    due.getMonth() === tomorrow.getMonth() &&
    due.getFullYear() === tomorrow.getFullYear()
  ) {
    return 'Tomorrow';
  }

  // Check if it's overdue
  if (isOverdue(dueDate)) {
    const daysOverdue = Math.floor((today.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
    if (daysOverdue === 1) {
      return 'Yesterday';
    }
    return `${daysOverdue} days overdue`;
  }

  // Format as date
  return due.toLocaleDateString(language, {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Sort tasks by various criteria
 */
export function sortTasks(
  tasks: TodoItem[],
  sortBy: 'due_date' | 'priority' | 'title' = 'due_date'
): TodoItem[] {
  const sorted = [...tasks];

  switch (sortBy) {
    case 'due_date':
      return sorted.sort((a, b) => {
        // Tasks without due date go to the end
        if (!a.due && !b.due) return 0;
        if (!a.due) return 1;
        if (!b.due) return -1;
        return new Date(a.due).getTime() - new Date(b.due).getTime();
      });

    case 'title':
      return sorted.sort((a, b) => a.summary.localeCompare(b.summary));

    case 'priority':
      // Note: Priority sorting would need the importance field from MicrosoftTodoTask
      // For now, we'll sort by due date as fallback
      return sortTasks(sorted, 'due_date');

    default:
      return sorted;
  }
}

/**
 * Filter tasks by completion status
 */
export function filterTasks(
  tasks: TodoItem[],
  showCompleted: boolean
): TodoItem[] {
  if (showCompleted) {
    return tasks;
  }
  return tasks.filter(task => task.status !== 'completed');
}

/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayISODate(): string {
  return new Date().toISOString().split('T')[0];
}
