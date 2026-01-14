import type { HomeAssistant, TodoItem, GetItemsResponse } from '../types';

/**
 * Fetch tasks from a todo entity using the todo.get_items service
 */
export async function fetchTasks(
  hass: HomeAssistant,
  entityId: string
): Promise<TodoItem[]> {
  try {
    const response = await hass.callService(
      'todo',
      'get_items',
      {},
      { entity_id: entityId },
      true // returnResponse
    ) as GetItemsResponse;

    return response?.[entityId]?.items ?? [];
  } catch (error) {
    console.error('Failed to fetch tasks:', error);
    return [];
  }
}

/**
 * Toggle task completion status
 */
export async function toggleTaskStatus(
  hass: HomeAssistant,
  entityId: string,
  taskUid: string,
  currentStatus: 'needs_action' | 'completed'
): Promise<void> {
  const newStatus = currentStatus === 'completed' ? 'needs_action' : 'completed';

  await hass.callService(
    'todo',
    'update_item',
    {
      item: taskUid,
      status: newStatus,
    },
    { entity_id: entityId }
  );
}

/**
 * Create a new task
 */
export async function createTask(
  hass: HomeAssistant,
  entityId: string,
  title: string,
  options?: {
    dueDate?: string;
    description?: string;
  }
): Promise<void> {
  const serviceData: Record<string, unknown> = {
    item: title,
  };

  if (options?.dueDate) {
    serviceData.due_date = options.dueDate;
  }

  if (options?.description) {
    serviceData.description = options.description;
  }

  await hass.callService('todo', 'add_item', serviceData, { entity_id: entityId });
}

/**
 * Delete a task
 */
export async function deleteTask(
  hass: HomeAssistant,
  entityId: string,
  taskUid: string
): Promise<void> {
  await hass.callService(
    'todo',
    'remove_item',
    { item: taskUid },
    { entity_id: entityId }
  );
}

/**
 * Get friendly name from entity
 */
export function getEntityName(hass: HomeAssistant, entityId: string): string {
  const entity = hass.states[entityId];
  return entity?.attributes?.friendly_name ?? entityId.split('.')[1] ?? entityId;
}

/**
 * Get todo statistics from entity attributes
 */
export function getTodoStats(hass: HomeAssistant, entityId: string) {
  const entity = hass.states[entityId];
  const attrs = entity?.attributes ?? {};

  return {
    total: (attrs.total_tasks as number) ?? 0,
    completed: (attrs.completed_tasks as number) ?? 0,
    incomplete: (attrs.incomplete_tasks as number) ?? 0,
    highPriority: (attrs.high_priority_tasks as number) ?? 0,
    overdue: (attrs.overdue_tasks as number) ?? 0,
  };
}
