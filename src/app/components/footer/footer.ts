import {ChangeDetectionStrategy, Component} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {ADVISOR_CONTACTS, COMPANY_INFO} from '../../data/contacts';
import {BRAND_LOGO_PATH} from '../../data/products';
import {AdvisorContact} from '../../models';
import {buildDefaultContactUrl} from '../../utils/whatsapp';

@Component({
  selector: 'app-footer',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="bg-black text-white">
      <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div class="grid grid-cols-1 gap-10 md:grid-cols-12">
          <!-- Logotipo original e identidad -->
          <div class="md:col-span-5">
            <img
              [src]="logoPath"
              alt="Logotipo original de Team Life Company - Equipo Vida S.R.L."
              referrerpolicy="no-referrer"
              class="h-20 w-20 object-contain"
            />
            <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Catálogo digital de productos de bienestar y nutrición para la
              campaña comercial presencial en {{ company.city }}.
            </p>
            <p
              class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">
                location_on
              </mat-icon>
              {{ company.city }}
            </p>
          </div>

          <!-- Enlaces rápidos -->
          <div class="md:col-span-3">
            <h3 class="text-sm font-semibold text-white">Navegación</h3>
            <ul class="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href="#inicio"
                  class="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#productos"
                  class="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Productos
                </a>
              </li>
              <li>
                <a
                  href="#modalidades"
                  class="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Consumidor y Distribuidor
                </a>
              </li>
              <li>
                <a
                  href="#contactos"
                  class="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Contactos
                </a>
              </li>
            </ul>
          </div>

          <!-- Contactos directos -->
          <div class="md:col-span-4">
            <h3 class="text-sm font-semibold text-white">
              Asesores en WhatsApp
            </h3>
            <ul class="mt-4 space-y-2.5">
              @for (advisor of advisors; track advisor.id) {
                <li>
                  <a
                    [href]="advisorUrl(advisor)"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm transition-colors hover:bg-white/15"
                  >
                    <span class="font-medium text-white">
                      {{ advisor.name }}
                    </span>
                    <span
                      class="inline-flex items-center gap-1.5 tabular-nums text-xs text-white/80"
                    >
                      {{ advisor.displayPhone }}
                      <mat-icon
                        class="!text-[16px] !w-[16px] !h-[16px] transition-transform group-hover:translate-x-0.5"
                      >
                        arrow_forward
                      </mat-icon>
                    </span>
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>

        <div
          class="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            © {{ currentYear }} {{ company.name }} · {{ company.city }}
          </p>
          <p class="max-w-lg sm:text-right">
            {{ company.distributorDisclaimer }}
          </p>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly logoPath = BRAND_LOGO_PATH;
  protected readonly company = COMPANY_INFO;
  protected readonly advisors = ADVISOR_CONTACTS;
  protected readonly currentYear = 2026;

  protected advisorUrl(advisor: AdvisorContact): string {
    return buildDefaultContactUrl(advisor);
  }
}
