import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {PriceMode} from '../../models';

@Component({
  selector: 'app-price-selector',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="inline-flex w-full max-w-sm rounded-xl border border-[#E3E6E3] bg-[#F5F6F5] p-1"
      role="tablist"
      aria-label="Seleccionar modalidad de precio"
    >
      <button
        type="button"
        role="tab"
        [attr.aria-selected]="mode() === 'consumidor'"
        (click)="modeChange.emit('consumidor')"
        class="flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer"
        [class.bg-black]="mode() === 'consumidor'"
        [class.text-white]="mode() === 'consumidor'"
        [class.shadow-sm]="mode() === 'consumidor'"
        [class.text-[#59605A]]="mode() !== 'consumidor'"
        [class.hover:text-black]="mode() !== 'consumidor'"
      >
        <mat-icon class="!text-[17px] !w-[17px] !h-[17px] !leading-[17px]">
          person
        </mat-icon>
        Consumidor
      </button>

      <button
        type="button"
        role="tab"
        [attr.aria-selected]="mode() === 'distribuidor'"
        (click)="modeChange.emit('distribuidor')"
        class="flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer"
        [class.bg-black]="mode() === 'distribuidor'"
        [class.text-white]="mode() === 'distribuidor'"
        [class.shadow-sm]="mode() === 'distribuidor'"
        [class.text-[#59605A]]="mode() !== 'distribuidor'"
        [class.hover:text-black]="mode() !== 'distribuidor'"
      >
        <mat-icon class="!text-[17px] !w-[17px] !h-[17px] !leading-[17px]">
          storefront
        </mat-icon>
        Distribuidor
      </button>
    </div>
  `,
})
export class PriceSelector {
  readonly mode = input.required<PriceMode>();
  readonly modeChange = output<PriceMode>();
}
