import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import {CommercialOptions} from './components/commercial-options/commercial-options';
import {ContactCards} from './components/contact-cards/contact-cards';
import {FloatingWhatsapp} from './components/floating-whatsapp/floating-whatsapp';
import {Footer} from './components/footer/footer';
import {Header} from './components/header/header';
import {Hero} from './components/hero/hero';
import {ProductCatalog} from './components/product-catalog/product-catalog';
import {ProductDetails} from './components/product-details/product-details';
import {ADVISOR_CONTACTS} from './data/contacts';
import {AdvisorContact, PriceMode, Product} from './models';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    Hero,
    ProductCatalog,
    CommercialOptions,
    ContactCards,
    Footer,
    ProductDetails,
    FloatingWhatsapp,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly advisors = ADVISOR_CONTACTS;
  protected readonly priceMode = signal<PriceMode>('consumidor');
  protected readonly selectedAdvisorId = signal<string>(ADVISOR_CONTACTS[0].id);
  protected readonly selectedProduct = signal<Product | null>(null);

  protected readonly selectedAdvisor = computed<AdvisorContact>(
    () =>
      ADVISOR_CONTACTS.find((a) => a.id === this.selectedAdvisorId()) ??
      ADVISOR_CONTACTS[0],
  );

  protected setPriceMode(mode: PriceMode): void {
    this.priceMode.set(mode);
  }

  protected setAdvisor(advisorId: string): void {
    this.selectedAdvisorId.set(advisorId);
  }

  protected openProduct(product: Product): void {
    this.selectedProduct.set(product);
  }

  protected closeProduct(): void {
    this.selectedProduct.set(null);
  }
}
