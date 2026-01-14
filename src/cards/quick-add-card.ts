import { LitElement, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import type { HomeAssistant, QuickAddCardConfig } from '../types';
import { sharedStyles } from '../styles/shared-styles';
import { quickAddStyles } from '../styles/quick-add-styles';
import { createTask, getEntityName } from '../utils/ha-helpers';
import { getTodayISODate } from '../utils/task-helpers';

type Priority = 'low' | 'normal' | 'high';

/**
 * Microsoft Todo Quick Add Card - compact card for quickly adding tasks
 */
class MicrosoftTodoQuickAddCard extends LitElement {
  private _hass?: HomeAssistant;

  @state() private _taskTitle = '';
  @state() private _selectedList = '';
  @state() private _dueDate = '';
  @state() private _priority: Priority = 'normal';
  @state() private _showSuccess = false;
  @state() private _submitting = false;

  private _config?: QuickAddCardConfig;
  private _successTimeout?: ReturnType<typeof setTimeout>;

  static styles = [sharedStyles, quickAddStyles];

  setConfig(config: QuickAddCardConfig): void {
    if (!config.entities || config.entities.length === 0) {
      throw new Error('Please define at least one entity');
    }
    this._config = config;
    this._selectedList = config.default_list ?? config.entities[0];
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  getCardSize(): number {
    return 2;
  }

  static getStubConfig() {
    return {
      entities: ['todo.tasks'],
      show_due_date: true,
      show_priority: false,
    };
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._successTimeout) {
      clearTimeout(this._successTimeout);
    }
  }

  private async _handleSubmit() {
    if (!this._hass || !this._config || !this._taskTitle.trim() || this._submitting) return;

    this._submitting = true;

    try {
      await createTask(this._hass, this._selectedList, this._taskTitle.trim(), {
        dueDate: this._dueDate || undefined,
      });

      // Reset form
      this._taskTitle = '';
      this._dueDate = '';
      this._priority = 'normal';

      // Show success message
      this._showSuccess = true;
      if (this._successTimeout) {
        clearTimeout(this._successTimeout);
      }
      this._successTimeout = setTimeout(() => {
        this._showSuccess = false;
      }, 2000);
    } catch (err) {
      console.error('Failed to create task:', err);
    } finally {
      this._submitting = false;
    }
  }

  private _handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this._handleSubmit();
    }
  }

  private _handleTitleChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this._taskTitle = input.value;
  }

  private _handleListChange(e: Event) {
    const select = e.target as HTMLSelectElement;
    this._selectedList = select.value;
  }

  private _handleDateChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this._dueDate = input.value;
  }

  private _setPriority(priority: Priority) {
    this._priority = priority;
  }

  render() {
    if (!this._config) {
      return html`<ha-card><div class="error">No configuration</div></ha-card>`;
    }

    const title = this._config.title ?? 'Quick Add';
    const showDueDate = this._config.show_due_date !== false;
    const showPriority = this._config.show_priority === true;

    return html`
      <ha-card>
        <div class="card-header">
          <h2 class="card-title">${title}</h2>
        </div>

        <div class="quick-add-form">
          ${this._showSuccess
            ? html`
                <div class="success-message">
                  <ha-icon icon="mdi:check-circle"></ha-icon>
                  <span>Task added successfully</span>
                </div>
              `
            : nothing}

          <div class="form-row main">
            <input
              type="text"
              class="task-input"
              placeholder="What needs to be done?"
              .value=${this._taskTitle}
              @input=${this._handleTitleChange}
              @keydown=${this._handleKeydown}
            />

            ${this._config.entities.length > 1
              ? html`
                  <select
                    class="list-select"
                    .value=${this._selectedList}
                    @change=${this._handleListChange}
                  >
                    ${this._config.entities.map(
                      entityId => html`
                        <option value=${entityId}>
                          ${this._hass ? getEntityName(this._hass, entityId) : entityId}
                        </option>
                      `
                    )}
                  </select>
                `
              : nothing}

            <button
              class="submit-btn"
              @click=${this._handleSubmit}
              ?disabled=${!this._taskTitle.trim() || this._submitting}
            >
              ${this._submitting ? 'Adding...' : 'Add'}
            </button>
          </div>

          ${showDueDate || showPriority
            ? html`
                <div class="options-row">
                  ${showDueDate
                    ? html`
                        <input
                          type="date"
                          class="date-input"
                          .value=${this._dueDate}
                          .min=${getTodayISODate()}
                          @change=${this._handleDateChange}
                          title="Due date"
                        />
                      `
                    : nothing}

                  ${showPriority
                    ? html`
                        <div class="priority-selector">
                          <button
                            class="priority-btn ${this._priority === 'low' ? 'selected' : ''}"
                            @click=${() => this._setPriority('low')}
                          >
                            Low
                          </button>
                          <button
                            class="priority-btn ${this._priority === 'normal' ? 'selected' : ''}"
                            @click=${() => this._setPriority('normal')}
                          >
                            Normal
                          </button>
                          <button
                            class="priority-btn high ${this._priority === 'high' ? 'selected' : ''}"
                            @click=${() => this._setPriority('high')}
                          >
                            High
                          </button>
                        </div>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>
      </ha-card>
    `;
  }
}

customElements.define('microsoft-todo-quick-add-card', MicrosoftTodoQuickAddCard);

export { MicrosoftTodoQuickAddCard };
