import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { TodoItem, HomeAssistant } from '../types';
import { taskItemStyles, priorityStyles, dueDateStyles } from '../styles/shared-styles';
import { isOverdue, isToday, formatDueDate } from '../utils/task-helpers';

/**
 * Task item component - displays a single task with checkbox, title, due date, and actions
 */
@customElement('todo-task-item')
export class TodoTaskItem extends LitElement {
  static styles = [
    taskItemStyles,
    priorityStyles,
    dueDateStyles,
    css`
      :host {
        display: block;
      }
    `,
  ];

  @property({ attribute: false }) hass!: HomeAssistant;
  @property({ attribute: false }) task!: TodoItem;
  @property({ type: Boolean }) showDelete = true;

  private _handleCheckboxClick() {
    this.dispatchEvent(
      new CustomEvent('task-toggle', {
        detail: { task: this.task },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _handleDeleteClick() {
    this.dispatchEvent(
      new CustomEvent('task-delete', {
        detail: { task: this.task },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _renderDueDate() {
    if (!this.task.due) return nothing;

    const overdue = this.task.status !== 'completed' && isOverdue(this.task.due);
    const today = isToday(this.task.due);
    const formattedDate = formatDueDate(this.task.due, this.hass?.language);

    return html`
      <span class="due-date ${overdue ? 'overdue' : ''} ${today ? 'today' : ''}">
        <ha-icon icon="mdi:calendar"></ha-icon>
        ${formattedDate}
      </span>
    `;
  }

  render() {
    const isCompleted = this.task.status === 'completed';

    return html`
      <div class="task-item ${isCompleted ? 'completed' : ''}">
        <div
          class="task-checkbox ${isCompleted ? 'checked' : ''}"
          @click=${this._handleCheckboxClick}
          role="checkbox"
          aria-checked=${isCompleted}
          tabindex="0"
        >
          ${isCompleted
            ? html`<ha-icon icon="mdi:check"></ha-icon>`
            : nothing}
        </div>

        <div class="task-content">
          <div class="task-title">${this.task.summary}</div>
          <div class="task-meta">
            ${this._renderDueDate()}
          </div>
        </div>

        ${this.showDelete
          ? html`
              <div class="task-actions">
                <button
                  class="task-action-btn delete"
                  @click=${this._handleDeleteClick}
                  title="Delete task"
                >
                  <ha-icon icon="mdi:delete-outline"></ha-icon>
                </button>
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'todo-task-item': TodoTaskItem;
  }
}
