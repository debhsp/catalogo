import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {COMPANY_INFO} from '../../data/contacts';
import {AdvisorContact, PriceMode, Product} from '../../models';
import {
  buildProductInquiryUrl,
  formatBolivianos,
} from '../../utils/whatsapp';

@Component({
  selector: 'app-product-details',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (product(); as item) {
      <div
        class="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="'pdp-title-' + item.id"
        (click)="onBackdropClick($event)"
        (keydown.escape)="onEscape()"
      >
        <div
          class="animate-slide-up relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-2xl md:grid md:grid-cols-12"
        >
          <!-- Botón cerrar -->
          <button
            type="button"
            (click)="closeModal.emit()"
            class="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E6E3] bg-white text-black shadow-sm transition-colors hover:bg-[#F5F6F5] cursor-pointer"
            aria-label="Cerrar detalles"
          >
            <mat-icon class="!text-[20px] !w-[20px] !h-[20px]">close</mat-icon>
          </button>

          <!-- Fotografía real ampliada sin deformar -->
          <div
            class="flex shrink-0 items-center justify-center bg-[#F5F6F5] p-4 sm:p-6 md:col-span-6 md:border-r md:border-[#E3E6E3]"
          >
            <div
              class="relative mx-auto flex h-[300px] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-2 sm:h-[360px] md:h-full md:max-h-[78vh]"
            >
              @if (!imageFailed()) {
                <img
                  [src]="item.image"
                  [alt]="item.name"
                  referrerpolicy="no-referrer"
                  (error)="imageFailed.set(true)"
                  class="h-full w-full object-contain"
                />
              } @else {
                <div
                  class="flex h-full w-full flex-col items-center justify-center bg-[#F5F6F5] p-6 text-center"
                >
                  <mat-icon
                    class="!text-[40px] !w-[40px] !h-[40px] text-[#59605A]"
                  >
                    inventory_2
                  </mat-icon>
                  <span class="mt-2 text-sm font-semibold text-black">
                    {{ item.name }}
                  </span>
                </div>
              }
            </div>
          </div>

          <!-- Información esencial y consulta directa -->
          <div
            class="flex-1 overflow-y-auto p-5 sm:p-7 md:col-span-6 md:max-h-[88vh]"
          >
            <p class="pr-8 text-xs font-medium text-[#59605A]">
              {{ company.displayName }}
              @if (item.presentation) {
                <span aria-hidden="true" class="mx-1.5 text-[#A7B0A8]">·</span>
                <span>{{ item.presentation }}</span>
              }
            </p>

            <h2
              [id]="'pdp-title-' + item.id"
              class="font-display mt-2 pr-8 text-2xl font-semibold leading-tight text-black sm:text-3xl"
            >
              {{ item.name }}
            </h2>

            <p class="mt-2 text-sm leading-relaxed text-[#59605A]">
              {{ item.shortDescription }}
            </p>

            <!-- Precios oficiales lado a lado -->
            <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div
                class="rounded-xl border p-3.5"
                [class.border-black]="priceMode() === 'consumidor'"
                [class.bg-[#F5F6F5]]="priceMode() === 'consumidor'"
                [class.border-[#E3E6E3]]="priceMode() !== 'consumidor'"
              >
                <span class="block text-xs font-medium text-[#59605A]">
                  Precio consumidor
                </span>
                <span class="mt-1 block text-2xl font-bold tabular-nums text-black">
                  {{ consumerPriceText() }}
                </span>
              </div>

              <div
                class="rounded-xl border p-3.5"
                [class.border-[#1E7A48]]="priceMode() === 'distribuidor'"
                [class.bg-[#EDF7F1]]="priceMode() === 'distribuidor'"
                [class.border-[#E3E6E3]]="priceMode() !== 'distribuidor'"
              >
                <span class="block text-xs font-semibold text-[#1E7A48]">
                  Precio distribuidor
                </span>
                <span
                  class="mt-1 block text-2xl font-bold tabular-nums text-[#155C35]"
                >
                  {{ distributorPriceText() }}
                </span>
              </div>
            </div>

            <p class="mt-2.5 text-xs leading-relaxed text-[#59605A]">
              {{ company.distributorDisclaimer }}
            </p>

            <!-- Ingredientes listados en la pieza gráfica oficial -->
            @if (item.ingredients.length > 0) {
              <div class="mt-6 border-t border-[#E3E6E3] pt-5">
                <h3 class="text-sm font-semibold text-black">
                  Ingredientes indicados en la presentación
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-[#59605A]">
                  {{ ingredientsText() }}
                </p>
              </div>
            }

            @if (item.notes) {
              <p class="mt-4 text-xs leading-relaxed text-[#59605A]">
                {{ item.notes }}
              </p>
            }

            <!-- Selección de asesor antes de consultar -->
            <div class="mt-6 border-t border-[#E3E6E3] pt-5">
              <p class="mb-2.5 text-xs font-semibold text-black">
                Elige tu asesor para consultar por WhatsApp:
              </p>
              <div class="flex flex-col gap-2">
                @for (advisor of advisors(); track advisor.id) {
                  <button
                    type="button"
                    (click)="advisorChange.emit(advisor.id)"
                    class="flex min-h-[48px] w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left transition-colors cursor-pointer"
                    [class.border-black]="selectedAdvisor().id === advisor.id"
                    [class.bg-[#F5F6F5]]="selectedAdvisor().id === advisor.id"
                    [class.border-[#E3E6E3]]="selectedAdvisor().id !== advisor.id"
                    [class.bg-white]="selectedAdvisor().id !== advisor.id"
                    [class.hover:bg-[#F5F6F5]]="
                      selectedAdvisor().id !== advisor.id
                    "
                  >
                    <span>
                      <span class="block text-sm font-semibold text-black">
                        {{ advisor.name }}
                      </span>
                      <span class="block text-xs tabular-nums text-[#59605A]">
                        {{ advisor.displayPhone }}
                      </span>
                    </span>
                    <mat-icon
                      class="!text-[20px] !w-[20px] !h-[20px]"
                      [class.text-black]="selectedAdvisor().id === advisor.id"
                      [class.text-[#B7BDB8]]="
                        selectedAdvisor().id !== advisor.id
                      "
                    >
                      {{
                        selectedAdvisor().id === advisor.id
                          ? 'radio_button_checked'
                          : 'radio_button_unchecked'
                      }}
                    </mat-icon>
                  </button>
                }
              </div>
            </div>

            <!-- Botón directo a WhatsApp -->
            <a
              [href]="inquiryUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E7A48] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#155C35] whitespace-nowrap"
            >
              <mat-icon class="!text-[20px] !w-[20px] !h-[20px] !leading-[20px]">
                chat
              </mat-icon>
              Consultar por WhatsApp con {{ selectedAdvisor().name }}
            </a>
          </div>
        </div>
      </div>
    }
  `,
})
export class ProductDetails {
  readonly product = input<Product | null>(null);
  readonly priceMode = input.required<PriceMode>();
  readonly advisors = input.required<AdvisorContact[]>();
  readonly selectedAdvisor = input.required<AdvisorContact>();

  readonly advisorChange = output<string>();
  readonly closeModal = output<void>();

  protected readonly company = COMPANY_INFO;
  protected readonly imageFailed = signal(false);

  constructor() {
    effect(() => {
      if (this.product()) {
        this.imageFailed.set(false);
      }
    });
  }

  protected readonly consumerPriceText = computed(() =>
    formatBolivianos(this.product()?.consumerPrice ?? null),
  );

  protected readonly distributorPriceText = computed(() =>
    formatBolivianos(this.product()?.distributorPrice ?? null),
  );

  protected readonly ingredientsText = computed(
    () => this.product()?.ingredients.join(' · ') ?? '',
  );

  protected readonly inquiryUrl = computed(() => {
    const item = this.product();
    if (!item) {
      return '#';
    }
    return buildProductInquiryUrl(
      this.selectedAdvisor(),
      item,
      this.priceMode(),
    );
  });

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal.emit();
    }
  }

  protected onEscape(): void {
    if (this.product()) {
      this.closeModal.emit();
    }
  }
}
