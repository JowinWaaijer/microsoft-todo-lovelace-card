import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { isOverdue, isToday, formatDueDate } from '../utils/task-helpers';

/**
 * Due date badge component - displays due date with overdue/today styling
 */
@customElement('todo-due-date-badge')
export class TodoDueDateBadge extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
    }

    .due-date {
      font-size: 0.8em;
      color: var(--secondary-text-color);
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .due-date.overdue {
      color: var(--error-color, #db4437);
      font-weight: 500;
    }

    .due-date.today {
      color: var(--warning-color, #ff9800);
    }

    .due-date ha-icon {
      --mdc-icon-size: 14px;
    }
  `;

  @property({ type: String }) due?: string;
  @property({ type: String }) language = 'en';
  @property({ type: Boolean }) completed = false;

  render() {
    if (!this.due) return nothing;

    const overdue = !this.completed && isOverdue(this.due);
    const today = isToday(this.due);
    const formattedDate = formatDueDate(this.due, this.language);

    return html`
      <span class="due-date ${overdue ? 'overdue' : ''} ${today ? 'today' : ''}">
        <ha-icon icon="mdi:calendar"></ha-icon>
        ${formattedDate}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'todo-due-date-badge': TodoDueDateBadge;
  }
}
