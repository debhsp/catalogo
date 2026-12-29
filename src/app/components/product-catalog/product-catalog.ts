import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {COMPANY_INFO} from '../../data/contacts';
import {PRODUCTS} from '../../data/products';
import {AdvisorContact, PriceMode, Product} from '../../models';
import {buildProductInquiryUrl} from '../../utils/whatsapp';
import {PriceSelector} from '../price-selector/price-selector';
import {ProductCard} from '../product-card/product-card';

@Component({
  selector: 'app-product-catalog',
  imports: [MatIconModule, PriceSelector, ProductCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="productos"
      class="bg-white py-14 sm:py-20 scroll-mt-[68px]"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- B. Interés: Encabezado + selector de modalidad -->
        <div
          class="flex flex-col gap-6 border-b border-[#E3E6E3] pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div class="max-w-xl">
            <h2
              class="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold leading-tight tracking-[-0.015em] text-black"
            >
              Conoce nuestros productos
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-[#59605A] sm:text-base">
              Compara rápidamente el precio para consumidor y distribuidor.
              Selecciona una modalidad para destacarla en todo el catálogo.
            </p>
          </div>

          <div class="flex flex-col gap-3 lg:items-end">
            <app-price-selector
              [mode]="priceMode()"
              (modeChange)="priceModeChange.emit($event)"
            />

            <!-- Selector rápido del asesor para consultas directas desde tarjetas -->
            <div class="flex flex-wrap items-center gap-1.5 text-xs">
              <span class="mr-1 text-[#59605A]">Consultar con:</span>
              @for (advisor of advisors(); track advisor.id) {
                <button
                  type="button"
                  (click)="advisorChange.emit(advisor.id)"
                  class="min-h-[34px] rounded-lg px-2.5 py-1 font-medium transition-colors cursor-pointer"
                  [class.bg-black]="selectedAdvisor().id === advisor.id"
                  [class.text-white]="selectedAdvisor().id === advisor.id"
                  [class.bg-[#F5F6F5]]="selectedAdvisor().id !== advisor.id"
                  [class.text-[#59605A]]="selectedAdvisor().id !== advisor.id"
                  [class.hover:bg-[#E3E6E3]]="
                    selectedAdvisor().id !== advisor.id
                  "
                >
                  {{ advisor.name }}
                </button>
              }
            </div>
          </div>
        </div>

        <!-- 4 productos principales con precios oficiales (grilla simétrica) -->
        <div
          class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          @for (product of pricedProducts; track product.id) {
            <app-product-card
              [product]="product"
              [priceMode]="priceMode()"
              [selectedAdvisor]="selectedAdvisor()"
              (viewDetails)="selectProduct.emit($event)"
            />
          }
        </div>

        <!-- Producto adicional (precio bajo consulta, sin inventar monto) -->
        @if (inquiryProduct; as extra) {
          <article
            class="mt-6 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-[#E3E6E3] bg-[#F5F6F5] p-4 sm:p-6 md:grid-cols-12"
          >
            <button
              type="button"
              (click)="selectProduct.emit(extra)"
              class="mx-auto flex h-56 w-44 items-center justify-center overflow-hidden rounded-xl bg-white p-2 cursor-pointer md:col-span-3 md:mx-0 md:h-64 md:w-full"
              [attr.aria-label]="'Ver detalles de ' + extra.name"
            >
              <img
                [src]="extra.image"
                [alt]="extra.name"
                referrerpolicy="no-referrer"
                loading="lazy"
                class="h-full w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
              />
            </button>

            <div class="md:col-span-6">
              <p class="text-xs font-medium text-[#59605A]">
                Línea infantil y familiar
                @if (extra.presentation) {
                  <span aria-hidden="true" class="mx-1.5 text-[#A7B0A8]">·</span>
                  <span>{{ extra.presentation }}</span>
                }
              </p>
              <h3 class="mt-1.5 text-2xl font-semibold text-black">
                {{ extra.name }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-[#59605A]">
                {{ extra.shortDescription }}
              </p>
              <p class="mt-3 text-sm font-semibold text-[#1E7A48]">
                Precio consumidor y distribuidor: Consultar con un asesor
              </p>
            </div>

            <div class="flex flex-col gap-2.5 md:col-span-3">
              <a
                [href]="inquiryProductUrl()"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E7A48] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#155C35] whitespace-nowrap"
              >
                <mat-icon
                  class="!text-[18px] !w-[18px] !h-[18px] !leading-[18px]"
                >
                  chat
                </mat-icon>
                Consultar precio
              </a>
              <button
                type="button"
                (click)="selectProduct.emit(extra)"
                class="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#E3E6E3] bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:border-black/30 whitespace-nowrap cursor-pointer"
              >
                <mat-icon
                  class="!text-[18px] !w-[18px] !h-[18px] !leading-[18px]"
                >
                  visibility
                </mat-icon>
                Ver detalles
              </button>
            </div>
          </article>
        }

        <!-- Aclaración obligatoria sobre el precio distribuidor -->
        <p class="mt-8 text-center text-xs leading-relaxed text-[#59605A]">
          {{ company.distributorDisclaimer }}
        </p>
      </div>
    </section>
  `,
})
export class ProductCatalog {
  readonly priceMode = input.required<PriceMode>();
  readonly advisors = input.required<AdvisorContact[]>();
  readonly selectedAdvisor = input.required<AdvisorContact>();

  readonly priceModeChange = output<PriceMode>();
  readonly advisorChange = output<string>();
  readonly selectProduct = output<Product>();

  protected readonly pricedProducts = PRODUCTS.filter(
    (p) => p.consumerPrice !== null && p.distributorPrice !== null,
  );
  protected readonly inquiryProduct =
    PRODUCTS.find((p) => p.consumerPrice === null) ?? null;
  protected readonly company = COMPANY_INFO;

  protected readonly inquiryProductUrl = computed(() => {
    if (!this.inquiryProduct) {
      return '#contactos';
    }
    return buildProductInquiryUrl(
      this.selectedAdvisor(),
      this.inquiryProduct,
      this.priceMode(),
    );
  });
}
