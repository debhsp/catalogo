import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {BRAND_LOGO_PATH} from '../../data/products';

@Component({
  selector: 'app-header',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 border-b border-white/15 bg-black text-white"
    >
      <div
        class="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8"
      >
        <!-- Zona 1: Logotipo original sin modificar sobre fondo negro a juego -->
        <a
          href="#inicio"
          (click)="closeMenu()"
          class="inline-flex min-h-[44px] shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label="Equipo Vida S.R.L. - Ir al inicio"
        >
          <img
            [src]="logoPath"
            alt="Logotipo original de Team Life Company - Equipo Vida S.R.L."
            referrerpolicy="no-referrer"
            class="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />
        </a>

        <!-- Zona 2: Navegación principal -->
        <nav
          class="hidden items-center gap-7 md:flex"
          aria-label="Navegación principal"
        >
          <a
            href="#inicio"
            class="whitespace-nowrap shrink-0 text-sm font-medium text-white/80 transition-colors hover:text-white hover:underline hover:underline-offset-8"
          >
            Inicio
          </a>
          <a
            href="#productos"
            class="whitespace-nowrap shrink-0 text-sm font-medium text-white/80 transition-colors hover:text-white hover:underline hover:underline-offset-8"
          >
            Productos
          </a>
          <a
            href="#modalidades"
            class="whitespace-nowrap shrink-0 text-sm font-medium text-white/80 transition-colors hover:text-white hover:underline hover:underline-offset-8"
          >
            Modalidades
          </a>
          <a
            href="#contactos"
            class="whitespace-nowrap shrink-0 text-sm font-medium text-white/80 transition-colors hover:text-white hover:underline hover:underline-offset-8"
          >
            Contactos
          </a>
        </nav>

        <!-- Zona 3: Acción principal + menú móvil -->
        <div class="flex shrink-0 items-center gap-2">
          <a
            href="#contactos"
            class="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-white/90 whitespace-nowrap shrink-0"
          >
            <mat-icon class="!text-[18px] !w-[18px] !h-[18px] !leading-[18px]">
              chat
            </mat-icon>
            <span>Asesores</span>
          </a>

          <button
            type="button"
            (click)="toggleMenu()"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 text-white transition-colors hover:bg-white/10 md:hidden cursor-pointer"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-label="Abrir menú de navegación"
          >
            <mat-icon class="!text-[22px] !w-[22px] !h-[22px] !leading-[22px]">
              {{ mobileMenuOpen() ? 'close' : 'menu' }}
            </mat-icon>
          </button>
        </div>
      </div>

      <!-- Menú móvil desplegable -->
      @if (mobileMenuOpen()) {
        <nav
          class="animate-fade-in border-t border-white/15 bg-black px-4 py-3 md:hidden"
          aria-label="Navegación móvil"
        >
          <div class="flex flex-col gap-1">
            <a
              href="#inicio"
              (click)="closeMenu()"
              class="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>Inicio</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-white/60">
                chevron_right
              </mat-icon>
            </a>
            <a
              href="#productos"
              (click)="closeMenu()"
              class="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>Productos</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-white/60">
                chevron_right
              </mat-icon>
            </a>
            <a
              href="#modalidades"
              (click)="closeMenu()"
              class="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>Modalidades</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-white/60">
                chevron_right
              </mat-icon>
            </a>
            <a
              href="#contactos"
              (click)="closeMenu()"
              class="flex min-h-[44px] items-center justify-between rounded-xl px-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              <span>Contactos</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-white/60">
                chevron_right
              </mat-icon>
            </a>
          </div>
        </nav>
      }
    </header>
  `,
})
export class Header {
  protected readonly logoPath = BRAND_LOGO_PATH;
  protected readonly mobileMenuOpen = signal(false);

  protected toggleMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
