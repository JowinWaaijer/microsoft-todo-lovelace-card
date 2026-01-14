import { LitElement, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import type { HomeAssistant, ListCardConfig, TodoItem } from '../types';
import { sharedStyles } from '../styles/shared-styles';
import { listCardStyles } from '../styles/list-card-styles';
import { fetchTasks, toggleTaskStatus, createTask, deleteTask, getEntityName } from '../utils/ha-helpers';
import { sortTasks, filterTasks } from '../utils/task-helpers';
import '../components/task-item';

type FilterMode = 'all' | 'active' | 'completed';

/**
 * Microsoft Todo List Card - displays tasks from a single list
 */
class MicrosoftTodoListCard extends LitElement {
  private _hass?: HomeAssistant;

  @state() private _tasks: TodoItem[] = [];
  @state() private _loading = true;
  @state() private _error?: string;
  @state() private _newTaskTitle = '';
  @state() private _filter: FilterMode = 'active';

  private _config?: ListCardConfig;
  private _lastFetch = 0;
  private _fetchInterval = 30 * 1000; // 30 seconds

  static styles = [sharedStyles, listCardStyles];

  setConfig(config: ListCardConfig): void {
    if (!config.entity) {
      throw new Error('Please define an entity');
    }
    this._config = config;

    // Set initial filter based on show_completed config
    if (config.show_completed) {
      this._filter = 'all';
    }
  }

  set hass(hass: HomeAssistant) {
    const oldHass = this._hass;
    this._hass = hass;

    const now = Date.now();
    if (!oldHass || now - this._lastFetch > this._fetchInterval) {
      this._fetchTasks();
    }
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  getCardSize(): number {
    return 3;
  }

  static getStubConfig() {
    return {
      entity: 'todo.tasks',
      title: 'My Tasks',
      show_completed: false,
      show_add_task: true,
    };
  }

  private async _fetchTasks(): Promise<void> {
    if (!this._hass || !this._config) return;

    this._loading = true;
    this._error = undefined;
    this._lastFetch = Date.now();

    try {
      const tasks = await fetchTasks(this._hass, this._config.entity);
      this._tasks = tasks;
    } catch (err) {
      console.error('Failed to fetch tasks:', err);
      this._error = 'Failed to load tasks';
      this._tasks = [];
    } finally {
      this._loading = false;
    }
  }

  private async _handleTaskToggle(e: CustomEvent) {
    if (!this._hass || !this._config) return;

    const task = e.detail.task as TodoItem;
    try {
      await toggleTaskStatus(this._hass, this._config.entity, task.uid, task.status);
      // Refresh tasks after toggle
      await this._fetchTasks();
    } catch (err) {
      console.error('Failed to toggle task:', err);
    }
  }

  private async _handleTaskDelete(e: CustomEvent) {
    if (!this._hass || !this._config) return;

    const task = e.detail.task as TodoItem;
    try {
      await deleteTask(this._hass, this._config.entity, task.uid);
      await this._fetchTasks();
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  }

  private async _handleAddTask() {
    if (!this._hass || !this._config || !this._newTaskTitle.trim()) return;

    try {
      await createTask(this._hass, this._config.entity, this._newTaskTitle.trim());
      this._newTaskTitle = '';
      await this._fetchTasks();
    } catch (err) {
      console.error('Failed to create task:', err);
    }
  }

  private _handleInputKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      this._handleAddTask();
    }
  }

  private _handleInputChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this._newTaskTitle = input.value;
  }

  private _setFilter(filter: FilterMode) {
    this._filter = filter;
  }

  private _getFilteredTasks(): TodoItem[] {
    let tasks = this._tasks;

    // Apply filter
    switch (this._filter) {
      case 'active':
        tasks = filterTasks(tasks, false);
        break;
      case 'completed':
        tasks = tasks.filter(t => t.status === 'completed');
        break;
      // 'all' shows everything
    }

    // Apply sorting
    tasks = sortTasks(tasks, this._config?.sort_by);

    // Apply max_items limit
    if (this._config?.max_items && this._config.max_items > 0) {
      tasks = tasks.slice(0, this._config.max_items);
    }

    return tasks;
  }

  render() {
    if (!this._config) {
      return html`<ha-card><div class="error">No configuration</div></ha-card>`;
    }

    const title = this._config.title ?? (this._hass ? getEntityName(this._hass, this._config.entity) : 'Tasks');
    const showAddTask = this._config.show_add_task !== false;

    return html`
      <ha-card>
        <div class="card-header">
          <h2 class="card-title">${title}</h2>
        </div>

        ${this._renderFilterBar()}

        <div class="card-content">
          ${this._loading && this._tasks.length === 0
            ? html`<div class="loading">Loading tasks...</div>`
            : this._error
            ? html`<div class="error">${this._error}</div>`
            : this._renderTasksList()}
        </div>

        ${showAddTask ? this._renderAddTaskForm() : nothing}
      </ha-card>
    `;
  }

  private _renderFilterBar() {
    return html`
      <div class="filter-bar">
        <button
          class="filter-btn ${this._filter === 'active' ? 'active' : ''}"
          @click=${() => this._setFilter('active')}
        >
          Active
        </button>
        <button
          class="filter-btn ${this._filter === 'all' ? 'active' : ''}"
          @click=${() => this._setFilter('all')}
        >
          All
        </button>
        <button
          class="filter-btn ${this._filter === 'completed' ? 'active' : ''}"
          @click=${() => this._setFilter('completed')}
        >
          Completed
        </button>
      </div>
    `;
  }

  private _renderTasksList() {
    const tasks = this._getFilteredTasks();

    if (tasks.length === 0) {
      return html`
        <div class="empty-state">
          <ha-icon icon="mdi:checkbox-marked-circle-outline"></ha-icon>
          <span>${this._filter === 'active' ? 'No active tasks' : 'No tasks'}</span>
        </div>
      `;
    }

    return html`
      <div class="tasks-list">
        ${tasks.map(
          task => html`
            <todo-task-item
              .hass=${this._hass}
              .task=${task}
              @task-toggle=${this._handleTaskToggle}
              @task-delete=${this._handleTaskDelete}
            ></todo-task-item>
          `
        )}
      </div>
    `;
  }

  private _renderAddTaskForm() {
    return html`
      <div class="add-task-form">
        <input
          type="text"
          class="add-task-input"
          placeholder="Add a task..."
          .value=${this._newTaskTitle}
          @input=${this._handleInputChange}
          @keydown=${this._handleInputKeydown}
        />
        <button
          class="add-task-btn"
          @click=${this._handleAddTask}
          ?disabled=${!this._newTaskTitle.trim()}
        >
          Add
        </button>
      </div>
    `;
  }
}

customElements.define('microsoft-todo-list-card', MicrosoftTodoListCard);

export { MicrosoftTodoListCard };
