import {isPlatformBrowser} from '@angular/common';
import {Injectable, PLATFORM_ID, inject, signal} from '@angular/core';

@Injectable({providedIn: 'root'})
export class ClipboardToast {
  private readonly platformId = inject(PLATFORM_ID);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  readonly toastMessage = signal<string>('');
  readonly toastVisible = signal<boolean>(false);

  async copyText(text: string, message: string): Promise<void> {
    if (isPlatformBrowser(this.platformId)) {
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          this.fallbackCopy(text);
        }
      } catch {
        this.fallbackCopy(text);
      }
    }
    this.showToast(message);
  }

  showToast(message: string): void {
    this.toastMessage.set(message);
    this.toastVisible.set(true);

    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
    }

    if (isPlatformBrowser(this.platformId)) {
      this.toastTimer = setTimeout(() => {
        this.toastVisible.set(false);
      }, 2200);
    }
  }

  private fallbackCopy(text: string): void {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    } catch {
      // Ignore copy failure in restricted environments while still giving user feedback
    }
  }
}
