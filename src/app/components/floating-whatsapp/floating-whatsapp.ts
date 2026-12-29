import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {ADVISOR_CONTACTS} from '../../data/contacts';
import {AdvisorContact} from '../../models';
import {buildDefaultContactUrl} from '../../utils/whatsapp';

@Component({
  selector: 'app-floating-whatsapp',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'close()',
  },
  template: `
    <div class="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      @if (open()) {
        <div
          class="animate-slide-up w-[calc(100vw-2rem)] max-w-[300px] overflow-hidden rounded-2xl border border-[#E3E6E3] bg-white shadow-xl"
          role="dialog"
          aria-label="Seleccionar asesor en WhatsApp"
        >
          <div class="flex items-center justify-between bg-black px-4 py-3 text-white">
            <div>
              <p class="text-sm font-semibold">Contactar por WhatsApp</p>
              <p class="text-[11px] text-white/75">Asesores en Oruro</p>
            </div>
            <button
              type="button"
              (click)="close()"
              class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
              aria-label="Cerrar opciones de WhatsApp"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">close</mat-icon>
            </button>
          </div>

          <ul class="divide-y divide-[#E3E6E3]">
            @for (advisor of advisors; track advisor.id) {
              <li>
                <a
                  [href]="advisorUrl(advisor)"
                  target="_blank"
                  rel="noopener noreferrer"
                  (click)="close()"
                  class="flex min-h-[54px] items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-[#EDF7F1]"
                >
                  <div class="flex min-w-0 items-center gap-3">
                    <span
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white"
                      aria-hidden="true"
                    >
                      {{ advisor.initials }}
                    </span>
                    <div class="min-w-0">
                      <span class="block truncate text-sm font-semibold text-black">
                        {{ advisor.name }}
                      </span>
                      <span class="block text-xs tabular-nums text-[#59605A]">
                        {{ advisor.displayPhone }}
                      </span>
                    </div>
                  </div>
                  <mat-icon
                    class="shrink-0 !text-[18px] !w-[18px] !h-[18px] text-[#1E7A48]"
                  >
                    arrow_forward
                  </mat-icon>
                </a>
              </li>
            }
          </ul>
        </div>
      }

      <button
        type="button"
        (click)="toggle()"
        class="inline-flex h-14 min-w-[56px] items-center justify-center gap-2 rounded-full bg-[#1E7A48] px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#155C35] cursor-pointer"
        [attr.aria-expanded]="open()"
        aria-label="Contactar a un asesor por WhatsApp"
      >
        <mat-icon class="!text-[24px] !w-[24px] !h-[24px] !leading-[24px]">
          {{ open() ? 'close' : 'chat' }}
        </mat-icon>
        <span class="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  `,
})
export class FloatingWhatsapp {
  protected readonly advisors = ADVISOR_CONTACTS;
  protected readonly open = signal(false);

  protected toggle(): void {
    this.open.update((state) => !state);
  }

  protected close(): void {
    this.open.set(false);
  }

  protected advisorUrl(advisor: AdvisorContact): string {
    return buildDefaultContactUrl(advisor);
  }
}
