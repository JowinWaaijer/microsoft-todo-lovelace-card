import { css } from 'lit';

export const listCardStyles = css`
  :host {
    display: block;
  }

  .tasks-list {
    display: flex;
    flex-direction: column;
  }

  .tasks-list:empty::after {
    content: 'No tasks';
    display: block;
    padding: 16px;
    text-align: center;
    color: var(--secondary-text-color);
  }

  .add-task-form {
    display: flex;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color, #e0e0e0);
  }

  .add-task-input {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 0.95em;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .add-task-input:focus {
    border-color: var(--primary-color);
  }

  .add-task-input::placeholder {
    color: var(--secondary-text-color);
  }

  .add-task-btn {
    padding: 8px 16px;
    border: none;
    border-radius: 8px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    cursor: pointer;
    font-size: 0.9em;
    font-weight: 500;
    transition: filter 0.2s ease;
  }

  .add-task-btn:hover {
    filter: brightness(1.1);
  }

  .add-task-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .filter-bar {
    display: flex;
    gap: 8px;
    padding: 8px 16px;
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }

  .filter-btn {
    padding: 4px 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 16px;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
    font-size: 0.85em;
    transition: all 0.2s ease;
  }

  .filter-btn:hover {
    border-color: var(--primary-color);
    color: var(--primary-color);
  }

  .filter-btn.active {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
`;
