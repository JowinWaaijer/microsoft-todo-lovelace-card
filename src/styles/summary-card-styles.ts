import { css } from 'lit';

export const summaryCardStyles = css`
  :host {
    display: block;
  }

  .summary-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 16px;
    padding: 16px;
  }

  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 12px;
    border-radius: 8px;
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
  }

  .stat-value {
    font-size: 2em;
    font-weight: 600;
    color: var(--primary-text-color);
    line-height: 1.2;
  }

  .stat-label {
    font-size: 0.85em;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }

  .stat-item.overdue .stat-value {
    color: var(--error-color, #db4437);
  }

  .stat-item.high-priority .stat-value {
    color: var(--warning-color, #ff9800);
  }

  .progress-section {
    padding: 0 16px 16px;
  }

  .progress-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }

  .progress-label {
    font-size: 0.9em;
    color: var(--secondary-text-color);
  }

  .progress-percentage {
    font-size: 0.9em;
    font-weight: 500;
    color: var(--primary-text-color);
  }

  .progress-bar {
    height: 8px;
    background: var(--divider-color, #e0e0e0);
    border-radius: 4px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: var(--primary-color);
    border-radius: 4px;
    transition: width 0.3s ease;
  }

  .lists-section {
    padding: 0 16px 16px;
  }

  .list-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    border-radius: 6px;
    margin-bottom: 4px;
  }

  .list-item:hover {
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
  }

  .list-name {
    font-size: 0.95em;
    color: var(--primary-text-color);
  }

  .list-count {
    font-size: 0.85em;
    color: var(--secondary-text-color);
  }

  .overdue-warning {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    margin: 0 16px 16px;
    background: rgba(219, 68, 55, 0.1);
    border-radius: 8px;
    color: var(--error-color, #db4437);
  }

  .overdue-warning ha-icon {
    --mdc-icon-size: 20px;
  }
`;
