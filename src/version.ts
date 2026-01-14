/**
 * Microsoft Todo Cards Version
 * Central version management
 */

export const VERSION = '1.0.0';
export const CARD_NAME = 'MICROSOFT-TODO-CARDS';

/**
 * Log version info to console with styled output
 */
export function logCardVersion(): void {
  console.info(
    `%c ${CARD_NAME} %c v${VERSION} `,
    'color: white; background: #0078D4; font-weight: bold; padding: 4px 8px; border-radius: 3px 0 0 3px;',
    'color: #0078D4; background: #E5F1FB; font-weight: bold; padding: 4px 8px; border-radius: 0 3px 3px 0;'
  );
}
