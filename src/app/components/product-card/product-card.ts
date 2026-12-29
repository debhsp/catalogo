import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {AdvisorContact, PriceMode, Product} from '../../models';
import {
  buildProductInquiryUrl,
  formatBolivianos,
} from '../../utils/whatsapp';

@Component({
  selector: 'app-product-card',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E6E3] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-black/25 hover:shadow-md"
    >
      <!-- Fotografía grande y sin deformar -->
      <button
        type="button"
        (click)="viewDetails.emit(product())"
        class="relative block w-full bg-[#F5F6F5] p-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
        [attr.aria-label]="'Ver detalles de ' + product().name"
      >
        <div
          class="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-white/70"
        >
          @if (!imageFailed()) {
            <img
              [src]="product().image"
              [alt]="product().name"
              referrerpolicy="no-referrer"
              loading="lazy"
              (error)="imageFailed.set(true)"
              class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          } @else {
            <div
              class="flex h-full w-full flex-col items-center justify-center bg-[#F5F6F5] p-6 text-center"
            >
              <mat-icon class="!text-[36px] !w-[36px] !h-[36px] text-[#59605A]">
                inventory_2
              </mat-icon>
              <p class="mt-2 text-sm font-semibold text-black">
                {{ product().name }}
              </p>
            </div>
          }
        </div>
      </button>

      <!-- Datos esenciales y comparación clara de precios -->
      <div class="flex flex-1 flex-col p-4 sm:p-5">
        <h3 class="text-xl font-semibold leading-snug text-black">
          {{ product().name }}
        </h3>

        <p class="mt-1 text-sm leading-relaxed text-[#59605A]">
          {{ product().shortDescription }}
        </p>

        <!-- Ambos precios siempre visibles y fáciles de comparar -->
        <div class="mt-4 space-y-2 border-t border-[#E3E6E3] pt-4">
          <!-- Precio Consumidor -->
          <div
            class="flex items-baseline justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors"
            [class.bg-[#F5F6F5]]="priceMode() === 'consumidor'"
            [class.ring-1]="priceMode() === 'consumidor'"
            [class.ring-black/15]="priceMode() === 'consumidor'"
          >
            <span
              class="text-xs font-medium"
              [class.text-black]="priceMode() === 'consumidor'"
              [class.text-[#59605A]]="priceMode() !== 'consumidor'"
            >
              Precio consumidor
            </span>
            <span
              class="tabular-nums font-bold"
              [class.text-xl]="priceMode() === 'consumidor'"
              [class.text-black]="priceMode() === 'consumidor'"
              [class.text-sm]="priceMode() !== 'consumidor'"
              [class.text-[#59605A]]="priceMode() !== 'consumidor'"
            >
              {{ consumerPriceText() }}
            </span>
          </div>

          <!-- Precio Distribuidor -->
          <div
            class="flex items-baseline justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors"
            [class.bg-[#EDF7F1]]="priceMode() === 'distribuidor'"
            [class.ring-1]="priceMode() === 'distribuidor'"
            [class.ring-[#1E7A48]/30]="priceMode() === 'distribuidor'"
          >
            <div class="flex flex-col">
              <span
                class="text-xs font-semibold"
                [class.text-[#155C35]]="priceMode() === 'distribuidor'"
                [class.text-[#1E7A48]]="priceMode() !== 'distribuidor'"
              >
                Precio distribuidor
              </span>
              <span class="text-[11px] text-[#59605A]">
                Distribuidores autorizados
              </span>
            </div>
            <span
              class="tabular-nums font-bold"
              [class.text-xl]="priceMode() === 'distribuidor'"
              [class.text-[#155C35]]="priceMode() === 'distribuidor'"
              [class.text-sm]="priceMode() !== 'distribuidor'"
              [class.text-[#1E7A48]]="priceMode() !== 'distribuidor'"
            >
              {{ distributorPriceText() }}
            </span>
          </div>
        </div>

        <!-- Botones claros y directos -->
        <div class="mt-auto flex flex-col gap-2 pt-5">
          <a
            [href]="whatsappUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E7A48] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#155C35] whitespace-nowrap"
          >
            <mat-icon class="!text-[18px] !w-[18px] !h-[18px] !leading-[18px]">
              chat
            </mat-icon>
            Consultar por WhatsApp
          </a>

          <button
            type="button"
            (click)="viewDetails.emit(product())"
            class="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#E3E6E3] bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:border-black/30 hover:bg-[#F5F6F5] whitespace-nowrap cursor-pointer"
          >
            <mat-icon class="!text-[18px] !w-[18px] !h-[18px] !leading-[18px]">
              visibility
            </mat-icon>
            Ver detalles
          </button>
        </div>
      </div>
    </article>
  `,
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly priceMode = input.required<PriceMode>();
  readonly selectedAdvisor = input.required<AdvisorContact>();
  readonly viewDetails = output<Product>();

  protected readonly imageFailed = signal(false);

  protected readonly consumerPriceText = computed(() =>
    formatBolivianos(this.product().consumerPrice),
  );

  protected readonly distributorPriceText = computed(() =>
    formatBolivianos(this.product().distributorPrice),
  );

  protected readonly whatsappUrl = computed(() =>
    buildProductInquiryUrl(
      this.selectedAdvisor(),
      this.product(),
      this.priceMode(),
    ),
  );
}
