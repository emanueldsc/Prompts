import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ClipboardToast} from '../services/clipboard-toast';

@Component({
  selector: 'app-copy-toast',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (clipboard.toastVisible()) {
      <div
        role="status"
        aria-live="polite"
        class="fixed bottom-6 right-6 z-50 inline-flex items-center gap-gutter-sm px-5 py-3 rounded-full bg-light-primary text-light-on-primary shadow-lg transition-opacity duration-surface-enter"
      >
        <span class="material-symbols-outlined text-title-md text-light-secondary-container" aria-hidden="true">
          check_circle
        </span>
        <span class="font-body text-label-lg">{{ clipboard.toastMessage() }}</span>
      </div>
    }
  `,
})
export class CopyToast {
  readonly clipboard = inject(ClipboardToast);
}
