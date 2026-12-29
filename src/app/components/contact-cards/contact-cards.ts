import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {ADVISOR_CONTACTS, COMPANY_INFO} from '../../data/contacts';
import {AdvisorContact} from '../../models';
import {buildDefaultContactUrl} from '../../utils/whatsapp';

@Component({
  selector: 'app-contact-cards',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- D. Acción: Contacto directo con los tres asesores en Oruro -->
    <section
      id="contactos"
      class="border-t border-[#E3E6E3] bg-white py-14 sm:py-20 scroll-mt-[68px]"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="text-sm font-medium text-[#59605A]">
            {{ company.city }}
          </p>
          <h2
            class="font-display mt-2 text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.015em] text-black"
          >
            Estamos en Oruro, ¡contáctanos!
          </h2>
          <p class="mt-2.5 text-sm leading-relaxed text-[#59605A] sm:text-base">
            Elige cualquiera de nuestros tres asesores para recibir atención
            directa por WhatsApp y coordinar tu consulta o pedido.
          </p>
        </div>

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          @for (advisor of advisors; track advisor.id) {
            <article
              class="flex flex-col rounded-2xl border border-[#E3E6E3] bg-[#F5F6F5] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-black/25 hover:bg-white hover:shadow-md"
            >
              <div class="flex items-center gap-4">
                @if (advisor.photo && !failedPhotos().has(advisor.id)) {
                  <img
                    [src]="advisor.photo"
                    [alt]="advisor.name"
                    referrerpolicy="no-referrer"
                    (error)="markPhotoFailed(advisor.id)"
                    class="h-14 w-14 shrink-0 rounded-full border border-[#E3E6E3] object-cover"
                  />
                } @else {
                  <div
                    class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-black text-base font-semibold text-white"
                    aria-hidden="true"
                  >
                    {{ advisor.initials }}
                  </div>
                }

                <div class="min-w-0">
                  <h3 class="truncate text-lg font-semibold text-black">
                    {{ advisor.name }}
                  </h3>
                  <p class="text-xs font-medium text-[#59605A]">
                    {{ advisor.role }}
                  </p>
                </div>
              </div>

              <div
                class="mt-5 flex items-center gap-2 border-t border-[#E3E6E3] pt-4 text-base font-semibold tabular-nums text-black"
              >
                <mat-icon
                  class="!text-[19px] !w-[19px] !h-[19px] text-[#1E7A48]"
                >
                  phone_iphone
                </mat-icon>
                <span>{{ advisor.displayPhone }}</span>
              </div>

              <a
                [href]="advisorUrl(advisor)"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E7A48] px-5 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#155C35] whitespace-nowrap"
              >
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px] !leading-[19px]">
                  chat
                </mat-icon>
                CONTACTAR
              </a>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class ContactCards {
  protected readonly advisors = ADVISOR_CONTACTS;
  protected readonly company = COMPANY_INFO;
  protected readonly failedPhotos = signal<Set<string>>(new Set());

  protected advisorUrl(advisor: AdvisorContact): string {
    return buildDefaultContactUrl(advisor);
  }

  protected markPhotoFailed(advisorId: string): void {
    this.failedPhotos.update((prev) => {
      const next = new Set(prev);
      next.add(advisorId);
      return next;
    });
  }
}
