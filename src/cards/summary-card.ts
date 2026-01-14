import { LitElement, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import type { HomeAssistant, SummaryCardConfig } from '../types';
import { sharedStyles } from '../styles/shared-styles';
import { summaryCardStyles } from '../styles/summary-card-styles';
import { getTodoStats, getEntityName } from '../utils/ha-helpers';

interface ListStats {
  entityId: string;
  name: string;
  total: number;
  completed: number;
  incomplete: number;
  highPriority: number;
  overdue: number;
}

/**
 * Microsoft Todo Summary Card - dashboard overview of todo lists
 */
class MicrosoftTodoSummaryCard extends LitElement {
  private _hass?: HomeAssistant;

  @state() private _stats: ListStats[] = [];

  private _config?: SummaryCardConfig;

  static styles = [sharedStyles, summaryCardStyles];

  setConfig(config: SummaryCardConfig): void {
    if (!config.entities || config.entities.length === 0) {
      throw new Error('Please define at least one entity');
    }
    this._config = config;
  }

  set hass(hass: HomeAssistant) {
    const oldHass = this._hass;
    this._hass = hass;

    // Update stats when hass changes
    if (hass && (!oldHass || this._hasEntitiesChanged(oldHass, hass))) {
      this._updateStats();
    }
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  private _hasEntitiesChanged(oldHass: HomeAssistant, newHass: HomeAssistant): boolean {
    if (!this._config) return false;

    return this._config.entities.some(entityId => {
      const oldState = oldHass.states[entityId];
      const newState = newHass.states[entityId];
      return JSON.stringify(oldState?.attributes) !== JSON.stringify(newState?.attributes);
    });
  }

  getCardSize(): number {
    return 2;
  }

  static getStubConfig() {
    return {
      entities: ['todo.tasks'],
      title: 'Todo Overview',
      show_overdue_warning: true,
    };
  }

  private _updateStats(): void {
    if (!this._hass || !this._config) return;

    this._stats = this._config.entities.map(entityId => {
      const stats = getTodoStats(this._hass!, entityId);
      return {
        entityId,
        name: getEntityName(this._hass!, entityId),
        ...stats,
      };
    });
  }

  private _getTotals() {
    return this._stats.reduce(
      (acc, list) => ({
        total: acc.total + list.total,
        completed: acc.completed + list.completed,
        incomplete: acc.incomplete + list.incomplete,
        highPriority: acc.highPriority + list.highPriority,
        overdue: acc.overdue + list.overdue,
      }),
      { total: 0, completed: 0, incomplete: 0, highPriority: 0, overdue: 0 }
    );
  }

  render() {
    if (!this._config) {
      return html`<ha-card><div class="error">No configuration</div></ha-card>`;
    }

    const title = this._config.title ?? 'Todo Overview';
    const totals = this._getTotals();
    const showOverdueWarning = this._config.show_overdue_warning !== false;
    const completionPercentage = totals.total > 0
      ? Math.round((totals.completed / totals.total) * 100)
      : 0;

    return html`
      <ha-card>
        <div class="card-header">
          <h2 class="card-title">${title}</h2>
        </div>

        ${showOverdueWarning && totals.overdue > 0
          ? this._renderOverdueWarning(totals.overdue)
          : nothing}

        <div class="summary-grid">
          <div class="stat-item">
            <span class="stat-value">${totals.incomplete}</span>
            <span class="stat-label">Active</span>
          </div>
          <div class="stat-item">
            <span class="stat-value">${totals.completed}</span>
            <span class="stat-label">Completed</span>
          </div>
          ${totals.overdue > 0
            ? html`
                <div class="stat-item overdue">
                  <span class="stat-value">${totals.overdue}</span>
                  <span class="stat-label">Overdue</span>
                </div>
              `
            : nothing}
          ${totals.highPriority > 0
            ? html`
                <div class="stat-item high-priority">
                  <span class="stat-value">${totals.highPriority}</span>
                  <span class="stat-label">High Priority</span>
                </div>
              `
            : nothing}
        </div>

        ${this._renderProgressBar(completionPercentage)}

        ${this._stats.length > 1 ? this._renderListsSection() : nothing}
      </ha-card>
    `;
  }

  private _renderOverdueWarning(count: number) {
    return html`
      <div class="overdue-warning">
        <ha-icon icon="mdi:alert-circle"></ha-icon>
        <span>${count} overdue task${count > 1 ? 's' : ''}</span>
      </div>
    `;
  }

  private _renderProgressBar(percentage: number) {
    return html`
      <div class="progress-section">
        <div class="progress-header">
          <span class="progress-label">Completion</span>
          <span class="progress-percentage">${percentage}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${percentage}%"></div>
        </div>
      </div>
    `;
  }

  private _renderListsSection() {
    return html`
      <div class="lists-section">
        ${this._stats.map(
          list => html`
            <div class="list-item">
              <span class="list-name">${list.name}</span>
              <span class="list-count">${list.incomplete} / ${list.total}</span>
            </div>
          `
        )}
      </div>
    `;
  }
}

customElements.define('microsoft-todo-summary-card', MicrosoftTodoSummaryCard);

export { MicrosoftTodoSummaryCard };
