import {
  ChangeDetectionStrategy,
  Component,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {COMPANY_INFO} from '../../data/contacts';
import {PRODUCTS} from '../../data/products';
import {Product} from '../../models';

@Component({
  selector: 'app-hero',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="border-b border-[#E3E6E3] bg-[#F5F6F5] overflow-hidden"
    >
      <div
        class="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div
          class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <!-- A. Atención: Mensaje principal directo -->
          <div class="lg:col-span-6">
            <p class="mb-3 text-sm font-medium text-[#59605A]">
              {{ company.displayName }}
              <span aria-hidden="true" class="mx-2 text-[#A7B0A8]">·</span>
              <span>{{ company.city }}</span>
            </p>

            <h1
              class="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-black"
            >
              ¡Tu bienestar merece lo mejor!
            </h1>

            <p
              class="mt-5 max-w-lg text-base leading-relaxed text-[#59605A] sm:text-lg"
            >
              Descubre nuestra selección de productos de bienestar y nutrición.
              Estamos en Oruro para atenderte.
            </p>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#productos"
                class="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-black px-7 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#1E211E] whitespace-nowrap"
              >
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px] !leading-[19px]">
                  arrow_downward
                </mat-icon>
                VER PRODUCTOS
              </a>

              <a
                href="#contactos"
                class="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-black/20 bg-white px-7 py-3 text-sm font-semibold tracking-wide text-black transition-colors hover:border-black hover:bg-black/5 whitespace-nowrap"
              >
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px] !leading-[19px]">
                  chat
                </mat-icon>
                CONTACTAR A UN ASESOR
              </a>
            </div>
          </div>

          <!-- Galería limpia con las fotografías reales de los 4 productos principales -->
          <div class="lg:col-span-6">
            <div
              class="grid grid-cols-2 gap-3 sm:gap-4"
              aria-label="Productos principales de Equipo Vida"
            >
              @for (product of heroProducts; track product.id; let i = $index) {
                <button
                  type="button"
                  (click)="previewProduct.emit(product)"
                  class="group flex flex-col overflow-hidden rounded-2xl border border-[#E3E6E3] bg-white p-2 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-black/30 hover:shadow-md cursor-pointer"
                  [class.sm:mt-6]="i % 2 === 1"
                  [attr.aria-label]="'Ver detalles de ' + product.name"
                >
                  <div
                    class="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F5F6F5]"
                  >
                    @if (!failedImages().has(product.id)) {
                      <img
                        [src]="product.image"
                        [alt]="product.name"
                        referrerpolicy="no-referrer"
                        loading="eager"
                        (error)="markImageFailed(product.id)"
                        class="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    } @else {
                      <div
                        class="flex h-full w-full flex-col items-center justify-center bg-[#F5F6F5] p-4 text-center"
                      >
                        <mat-icon
                          class="!text-[32px] !w-[32px] !h-[32px] text-[#59605A]"
                        >
                          inventory_2
                        </mat-icon>
                        <span class="mt-2 text-xs font-semibold text-black">
                          {{ product.name }}
                        </span>
                      </div>
                    }
                  </div>
                  <div class="mt-2 flex items-center justify-between gap-2 px-1">
                    <span
                      class="truncate text-xs font-semibold text-[#1E211E] sm:text-sm"
                    >
                      {{ product.name }}
                    </span>
                    <mat-icon
                      class="!text-[16px] !w-[16px] !h-[16px] shrink-0 text-[#59605A] transition-transform group-hover:translate-x-0.5 group-hover:text-black"
                    >
                      arrow_forward
                    </mat-icon>
                  </div>
                </button>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  readonly previewProduct = output<Product>();
  protected readonly company = COMPANY_INFO;
  protected readonly heroProducts = PRODUCTS.slice(0, 4);
  protected readonly failedImages = signal<Set<string>>(new Set());

  protected markImageFailed(productId: string): void {
    this.failedImages.update((prev) => {
      const next = new Set(prev);
      next.add(productId);
      return next;
    });
  }
}
