import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CriarCardapio } from '../criar-cardapio/criar-cardapio';

describe('CardapioSemanalComponent', () => {
   let component: CriarCardapio;
   let fixture: ComponentFixture<CriarCardapio>;

   beforeEach(async () => {
      await TestBed.configureTestingModule({
         imports: [CriarCardapio]
      })
         .compileComponents();

      fixture = TestBed.createComponent(CriarCardapio);
      component = fixture.componentInstance;
      fixture.detectChanges();
   });

   it('should create', () => {
      expect(component).toBeTruthy();
   });
});
