import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {COMPANY_INFO} from '../../data/contacts';
import {AdvisorContact, PriceMode} from '../../models';
import {buildDistributorInquiryUrl} from '../../utils/whatsapp';

@Component({
  selector: 'app-commercial-options',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- C. Deseo: Modalidades comerciales y oportunidad de distribución -->
    <section
      id="modalidades"
      class="border-t border-[#E3E6E3] bg-[#F5F6F5] py-14 sm:py-20 scroll-mt-[68px]"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <h2
            class="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.015em] text-black"
          >
            Elige la opción que mejor se adapte a ti
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-[#59605A] sm:text-base">
            Consulta nuestros precios oficiales según tu modalidad de compra.
          </p>
        </div>

        <!-- Dos modalidades claras -->
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <!-- Opción Consumidor -->
          <div
            class="flex flex-col rounded-2xl border border-[#E3E6E3] bg-white p-6 sm:p-8"
          >
            <span class="text-xs font-semibold tracking-wide text-[#59605A]">
              Modalidad 01
            </span>
            <h3 class="mt-2 text-2xl font-semibold text-black">Consumidor</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-[#59605A] sm:text-base">
              Precio de compra para consumidor final en cualquiera de los
              productos disponibles durante nuestra visita comercial en Oruro.
            </p>
            <a
              href="#productos"
              (click)="chooseMode.emit('consumidor')"
              class="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-black/20 bg-white px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:border-black hover:bg-[#F5F6F5] sm:w-auto"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">
                person
              </mat-icon>
              Ver precios consumidor
            </a>
          </div>

          <!-- Opción Distribuidor -->
          <div
            class="flex flex-col rounded-2xl border border-[#1E7A48]/30 bg-[#EDF7F1] p-6 sm:p-8"
          >
            <span class="text-xs font-semibold tracking-wide text-[#1E7A48]">
              Modalidad 02
            </span>
            <h3 class="mt-2 text-2xl font-semibold text-[#155C35]">
              Distribuidor
            </h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-[#1E211E]/80 sm:text-base">
              Precio especial para distribuidores autorizados.
              {{ company.distributorDisclaimer }}
            </p>
            <a
              href="#productos"
              (click)="chooseMode.emit('distribuidor')"
              class="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E7A48] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#155C35] sm:w-auto"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">
                storefront
              </mat-icon>
              Ver precios distribuidor
            </a>
          </div>
        </div>

        <!-- Bloque adicional: ¿Te gustaría convertirte en distribuidor? -->
        <div
          class="mt-8 flex flex-col gap-6 rounded-2xl bg-black p-6 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <div class="max-w-2xl">
            <h3
              class="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl"
            >
              ¿Te gustaría convertirte en distribuidor?
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
              Conoce las oportunidades de distribución de Equipo Vida y descubre
              cómo formar parte de nuestra comunidad comercial.
            </p>
          </div>

          <a
            [href]="distributorUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 text-sm font-semibold tracking-wide text-black transition-colors hover:bg-white/90 whitespace-nowrap"
          >
            <mat-icon class="!text-[19px] !w-[19px] !h-[19px] !leading-[19px]">
              chat
            </mat-icon>
            QUIERO MÁS INFORMACIÓN
          </a>
        </div>
      </div>
    </section>
  `,
})
export class CommercialOptions {
  readonly selectedAdvisor = input.required<AdvisorContact>();
  readonly chooseMode = output<PriceMode>();

  protected readonly company = COMPANY_INFO;
  protected readonly distributorUrl = computed(() =>
    buildDistributorInquiryUrl(this.selectedAdvisor()),
  );
}
