import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

/**
 * Single source of truth for the Privacy Notice, disclaimers, and terms.
 * Shown on first launch (components/TermsAgreementModal) and in Settings > About.
 *
 * Bump TERMS_VERSION whenever the wording changes so the notice stays traceable.
 */
export const TERMS_VERSION = '2.0.1';
export const TERMS_LAST_UPDATED = 'November 26, 2026';

export type TermsTone = 'privacy' | 'disclaimer' | 'terms';

export interface TermsSection {
  id: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  tone: TermsTone;
  title: string;
  paragraphs: string[];
}

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'stored-data',
    icon: 'lock-closed',
    tone: 'privacy',
    title: 'What Penny Wise stores on this device',
    paragraphs: [
      'Everything you type stays in this app\'s private storage: savings account names and balances, your monthly allowance and remaining budget, extra money entries and their notes, expense titles, amounts and dates, subscription names, amounts, start months and per-month changes or skips, monthly savings history, and the app\'s own settings (terms acceptance, backup permission, reminder preferences).',
      'On Android and iOS that storage is the app\'s sandboxed store; on the web version it is your browser\'s local storage. There is no Penny Wise account, no sign-in, and no cloud sync.',
    ],
  },
  {
    id: 'no-collection',
    icon: 'eye-off',
    tone: 'privacy',
    title: 'Nothing is collected, tracked, or shared',
    paragraphs: [
      'Penny Wise contains no analytics, advertising, crash-reporting, or third-party tracking code, and it sends no request that carries your ledger data to anyone. The developer cannot view, sell, rent, or share what you enter, because it is never transmitted.',
      'Your data leaves the app only when you deliberately export it: "Export backup" writes a JSON file that you save or send using your device\'s own file picker and share sheet, and "Restore backup" reads a file you select. That file is not encrypted, so treat it like a bank statement and store it somewhere private.',
    ],
  },
  {
    id: 'deletion',
    icon: 'trash-outline',
    tone: 'disclaimer',
    title: 'Deleting the app, backups, and data loss',
    paragraphs: [
      'Uninstalling Penny Wise, clearing its data in system settings, or clearing site data in a browser permanently deletes your ledger. There is no server copy, so the developer cannot restore it for you, and restoring a backup replaces the current ledger without undo.',
      'Your operating system may include app data in device backups (for example Google backup on Android or iCloud device backup on iOS) if you have enabled them. That is controlled by your OS settings, not by Penny Wise, and it is not guaranteed to exist or to restore. Keep your own exported backups.',
    ],
  },
  {
    id: 'permissions',
    icon: 'notifications-outline',
    tone: 'privacy',
    title: 'Permissions Penny Wise requests',
    paragraphs: [
      'Notifications: only to schedule the daily reminders you switch on (1:00 PM and 8:30 PM local time). They are scheduled by your device\'s OS, contain fixed reminder text with no balances or expense details, and can be turned off in the app or in system settings at any time.',
      'Files: only when you tap Export or Restore, through the system picker and share sheet. Penny Wise does not request or use your location, contacts, camera, microphone, photos, SMS, health data, or advertising ID.',
    ],
  },
  {
    id: 'not-advice',
    icon: 'calculator-outline',
    tone: 'disclaimer',
    title: 'An informational tool, not financial advice',
    paragraphs: [
      'Penny Wise is a manual budgeting calculator and ledger. It does not connect to banks, cards, or e-wallets, cannot move money, and cannot verify any figure you enter. Remaining budget, rollover, and savings totals are arithmetic over your own inputs and are only as accurate as those inputs.',
      'It is not a bank, broker, lender, accountant, or registered financial adviser, and nothing in it is financial, investment, tax, or legal advice. Check your entries against your bank and card statements; decisions you make using the numbers shown are your own.',
    ],
  },
  {
    id: 'warranty-liability',
    icon: 'shield-outline',
    tone: 'terms',
    title: 'No warranty and limitation of liability',
    paragraphs: [
      'Penny Wise is provided "as is" and "as available", without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, accuracy, and non-infringement. No warranty is given that it will run uninterrupted or error-free, or that any defect will be corrected.',
      'To the maximum extent permitted by law, the developer is not liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, lost data, or financial loss or decisions arising from use of, or inability to use, Penny Wise, including data lost when the app is uninstalled or its storage cleared. Where liability cannot be excluded, total liability is limited to the amount you paid for the app (zero if it was free). Nothing in this notice excludes or limits liability that cannot be excluded under the mandatory consumer-protection laws that apply to you.',
    ],
  },
  {
    id: 'changes',
    icon: 'document-text',
    tone: 'terms',
    title: 'Version and changes to this notice',
    paragraphs: [
      `This notice is version ${TERMS_VERSION}, last updated ${TERMS_LAST_UPDATED}. When the wording changes, the new text ships with the app update and is always readable in Settings > About. Continuing to use Penny Wise after an update means you accept the notice shipped with that version, so review it after major updates.`,
    ],
  },
];
