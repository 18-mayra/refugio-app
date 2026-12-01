import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalleAnimalPage } from './detalle-animal.page';

describe('DetalleAnimalPage', () => {
  let component: DetalleAnimalPage;
  let fixture: ComponentFixture<DetalleAnimalPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalleAnimalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
