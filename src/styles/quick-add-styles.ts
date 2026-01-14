import { css } from 'lit';

export const quickAddStyles = css`
  :host {
    display: block;
  }

  .quick-add-form {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
  }

  .form-row {
    display: flex;
    gap: 8px;
  }

  .form-row.main {
    flex-wrap: wrap;
  }

  .task-input {
    flex: 1;
    min-width: 150px;
    padding: 10px 14px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 1em;
    outline: none;
    transition: border-color 0.2s ease;
  }

  .task-input:focus {
    border-color: var(--primary-color);
  }

  .task-input::placeholder {
    color: var(--secondary-text-color);
  }

  .list-select {
    min-width: 120px;
    padding: 10px 14px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 0.95em;
    outline: none;
    cursor: pointer;
  }

  .list-select:focus {
    border-color: var(--primary-color);
  }

  .options-row {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    align-items: center;
  }

  .date-input {
    padding: 8px 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font-size: 0.9em;
    outline: none;
    cursor: pointer;
  }

  .date-input:focus {
    border-color: var(--primary-color);
  }

  .priority-selector {
    display: flex;
    gap: 4px;
  }

  .priority-btn {
    padding: 6px 12px;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 6px;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
    font-size: 0.85em;
    transition: all 0.2s ease;
  }

  .priority-btn:hover {
    border-color: var(--primary-color);
  }

  .priority-btn.selected {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }

  .priority-btn.high.selected {
    background: var(--error-color, #db4437);
    border-color: var(--error-color, #db4437);
  }

  .submit-btn {
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    cursor: pointer;
    font-size: 0.95em;
    font-weight: 500;
    transition: all 0.2s ease;
    white-space: nowrap;
  }

  .submit-btn:hover {
    filter: brightness(1.1);
  }

  .submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .success-message {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px;
    background: rgba(76, 175, 80, 0.1);
    border-radius: 8px;
    color: var(--success-color, #4caf50);
    font-size: 0.9em;
    animation: fadeIn 0.3s ease;
  }

  .success-message ha-icon {
    --mdc-icon-size: 18px;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
