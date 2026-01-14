import { LitElement, html, css, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

type Priority = 'low' | 'normal' | 'high';

/**
 * Priority badge component - displays task priority with visual indicator
 */
@customElement('todo-priority-badge')
export class TodoPriorityBadge extends LitElement {
  static styles = css`
    :host {
      display: inline-flex;
    }

    .priority-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 0.75em;
      padding: 2px 6px;
      border-radius: 4px;
    }

    .priority-badge ha-icon {
      --mdc-icon-size: 12px;
    }

    .priority-badge.high {
      background: rgba(219, 68, 55, 0.1);
      color: var(--error-color, #db4437);
    }

    .priority-badge.high ha-icon {
      color: var(--error-color, #db4437);
    }

    .priority-badge.low {
      background: var(--disabled-color, rgba(0, 0, 0, 0.08));
      color: var(--secondary-text-color);
    }

    /* Normal priority is not shown */
  `;

  @property({ type: String }) priority: Priority = 'normal';

  render() {
    // Don't show badge for normal priority
    if (this.priority === 'normal') return nothing;

    const icon = this.priority === 'high' ? 'mdi:flag' : 'mdi:flag-outline';
    const label = this.priority === 'high' ? 'High' : 'Low';

    return html`
      <span class="priority-badge ${this.priority}">
        <ha-icon icon=${icon}></ha-icon>
        ${label}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'todo-priority-badge': TodoPriorityBadge;
  }
}
