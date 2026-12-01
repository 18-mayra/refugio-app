import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvisoModalComponent } from './aviso-modal.component';

describe('AvisoModalComponent', () => {
  let component: AvisoModalComponent;
  let fixture: ComponentFixture<AvisoModalComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AvisoModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
