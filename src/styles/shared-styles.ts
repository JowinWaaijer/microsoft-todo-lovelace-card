import { css } from 'lit';

/**
 * Shared styles for all Microsoft Todo cards
 * Uses Home Assistant theme CSS variables for consistency
 */
export const sharedStyles = css`
  :host {
    --todo-transition: 0.2s ease;
    --todo-border-radius: 8px;
    --todo-spacing-xs: 4px;
    --todo-spacing-sm: 8px;
    --todo-spacing-md: 12px;
    --todo-spacing-lg: 16px;
  }

  ha-card {
    overflow: hidden;
  }

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--todo-spacing-lg);
    padding-bottom: var(--todo-spacing-sm);
  }

  .card-title {
    font-size: 1.1em;
    font-weight: 500;
    color: var(--primary-text-color);
    margin: 0;
  }

  .card-content {
    padding: var(--todo-spacing-md) var(--todo-spacing-lg);
  }

  /* Loading state */
  .loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--todo-spacing-lg);
    color: var(--secondary-text-color);
  }

  /* Empty state */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: var(--todo-spacing-lg);
    color: var(--secondary-text-color);
    text-align: center;
  }

  .empty-state ha-icon {
    --mdc-icon-size: 48px;
    margin-bottom: var(--todo-spacing-sm);
    opacity: 0.5;
  }

  /* Error state */
  .error {
    padding: var(--todo-spacing-lg);
    color: var(--error-color);
    text-align: center;
  }
`;

/**
 * Priority colors using HA theme variables
 */
export const priorityStyles = css`
  .priority-high {
    color: var(--error-color, #db4437);
  }

  .priority-normal {
    color: var(--primary-text-color);
  }

  .priority-low {
    color: var(--secondary-text-color);
  }

  .priority-badge {
    display: inline-flex;
    align-items: center;
    gap: var(--todo-spacing-xs);
    font-size: 0.75em;
    padding: 2px 6px;
    border-radius: 4px;
  }

  .priority-badge.high {
    background: rgba(var(--rgb-red, 219, 68, 55), 0.1);
    color: var(--error-color, #db4437);
  }

  .priority-badge.low {
    background: var(--disabled-color, rgba(0, 0, 0, 0.1));
    color: var(--secondary-text-color);
  }
`;

/**
 * Due date styles with overdue highlighting
 */
export const dueDateStyles = css`
  .due-date {
    font-size: 0.8em;
    color: var(--secondary-text-color);
    display: inline-flex;
    align-items: center;
    gap: var(--todo-spacing-xs);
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

/**
 * Task item styles
 */
export const taskItemStyles = css`
  .task-item {
    display: flex;
    align-items: flex-start;
    gap: var(--todo-spacing-md);
    padding: var(--todo-spacing-md);
    border-radius: var(--todo-border-radius);
    transition: background var(--todo-transition);
  }

  .task-item:hover {
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
  }

  .task-checkbox {
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    border: 2px solid var(--divider-color, #e0e0e0);
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all var(--todo-transition);
    margin-top: 2px;
  }

  .task-checkbox:hover {
    border-color: var(--primary-color);
  }

  .task-checkbox.checked {
    background: var(--primary-color);
    border-color: var(--primary-color);
  }

  .task-checkbox.checked ha-icon {
    --mdc-icon-size: 14px;
    color: var(--text-primary-color, #fff);
  }

  .task-content {
    flex: 1;
    min-width: 0;
  }

  .task-title {
    color: var(--primary-text-color);
    word-break: break-word;
  }

  .task-item.completed .task-title {
    text-decoration: line-through;
    color: var(--secondary-text-color);
  }

  .task-meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--todo-spacing-sm);
    margin-top: var(--todo-spacing-xs);
  }

  .task-actions {
    display: flex;
    gap: var(--todo-spacing-xs);
    opacity: 0;
    transition: opacity var(--todo-transition);
  }

  .task-item:hover .task-actions {
    opacity: 1;
  }

  .task-action-btn {
    background: none;
    border: none;
    padding: var(--todo-spacing-xs);
    cursor: pointer;
    border-radius: 4px;
    color: var(--secondary-text-color);
    transition: all var(--todo-transition);
  }

  .task-action-btn:hover {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }

  .task-action-btn.delete:hover {
    color: var(--error-color);
  }
`;

/**
 * Form input styles
 */
export const formStyles = css`
  .input-row {
    display: flex;
    gap: var(--todo-spacing-sm);
    align-items: center;
  }

  .text-input {
    flex: 1;
    padding: var(--todo-spacing-sm) var(--todo-spacing-md);
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: var(--todo-border-radius);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 0.95em;
    outline: none;
    transition: border-color var(--todo-transition);
  }

  .text-input:focus {
    border-color: var(--primary-color);
  }

  .text-input::placeholder {
    color: var(--secondary-text-color);
  }

  .select-input {
    padding: var(--todo-spacing-sm) var(--todo-spacing-md);
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: var(--todo-border-radius);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 0.95em;
    outline: none;
    cursor: pointer;
  }

  .btn {
    padding: var(--todo-spacing-sm) var(--todo-spacing-md);
    border: none;
    border-radius: var(--todo-border-radius);
    cursor: pointer;
    font-size: 0.9em;
    font-weight: 500;
    transition: all var(--todo-transition);
  }

  .btn-primary {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }

  .btn-primary:hover {
    filter: brightness(1.1);
  }

  .btn-primary:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
