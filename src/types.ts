// Home Assistant types
export interface HomeAssistant {
  states: Record<string, HassEntity>;
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: { entity_id: string | string[] },
    returnResponse?: boolean
  ): Promise<unknown>;
  callApi<T>(method: string, path: string): Promise<T>;
  language: string;
  config: {
    time_zone: string;
  };
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: TodoEntityAttributes;
  last_changed: string;
  last_updated: string;
}

// Microsoft Todo entity attributes
export interface TodoEntityAttributes {
  total_tasks?: number;
  completed_tasks?: number;
  incomplete_tasks?: number;
  high_priority_tasks?: number;
  overdue_tasks?: number;
  is_shared?: boolean;
  list_id?: string;
  friendly_name?: string;
  [key: string]: unknown;
}

// Task item from Home Assistant todo platform
export interface TodoItem {
  uid: string;
  summary: string;
  status: 'needs_action' | 'completed';
  due?: string; // ISO date or datetime
  description?: string;
}

// Extended task with Microsoft Todo specific properties
export interface MicrosoftTodoTask extends TodoItem {
  importance?: 'low' | 'normal' | 'high';
  categories?: string[];
}

// Card configurations
export interface ListCardConfig {
  type: string;
  entity: string;
  title?: string;
  show_completed?: boolean;
  show_add_task?: boolean;
  max_items?: number;
  sort_by?: 'due_date' | 'priority' | 'title';
}

export interface SummaryCardConfig {
  type: string;
  entities: string[];
  title?: string;
  show_overdue_warning?: boolean;
}

export interface QuickAddCardConfig {
  type: string;
  entities: string[];
  default_list?: string;
  show_due_date?: boolean;
  show_priority?: boolean;
}

// Union type for all card configs
export type CardConfig = ListCardConfig | SummaryCardConfig | QuickAddCardConfig;

// Response from todo.get_items service
export interface GetItemsResponse {
  [entityId: string]: {
    items: TodoItem[];
  };
}
