/**
 * Microsoft Todo Lovelace Cards
 * A card bundle for Home Assistant's Microsoft Todo integration
 */

// Import version logging
import { logCardVersion } from './version';

// Import all cards (this registers them as custom elements)
import './cards/list-card';
import './cards/summary-card';
import './cards/quick-add-card';

// Log version on load
logCardVersion();

// Type for custom cards registry
interface CustomCardInfo {
  type: string;
  name: string;
  description: string;
  preview: boolean;
  documentationURL?: string;
}

// Extend window type
declare global {
  interface Window {
    customCards?: CustomCardInfo[];
  }
}

// Register cards for the Lovelace card picker
window.customCards = window.customCards || [];

window.customCards.push({
  type: 'microsoft-todo-list-card',
  name: 'Microsoft Todo List',
  description: 'Display and manage tasks from a Microsoft To Do list',
  preview: true,
});

window.customCards.push({
  type: 'microsoft-todo-summary-card',
  name: 'Microsoft Todo Summary',
  description: 'Dashboard overview of your Microsoft To Do lists',
  preview: true,
});

window.customCards.push({
  type: 'microsoft-todo-quick-add-card',
  name: 'Microsoft Todo Quick Add',
  description: 'Quickly add tasks to your Microsoft To Do lists',
  preview: true,
});

// Export cards for external usage
export { MicrosoftTodoListCard } from './cards/list-card';
export { MicrosoftTodoSummaryCard } from './cards/summary-card';
export { MicrosoftTodoQuickAddCard } from './cards/quick-add-card';
