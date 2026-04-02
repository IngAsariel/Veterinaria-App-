import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardarCliente } from './guardar-cliente';

describe('GuardarCliente', () => {
  let component: GuardarCliente;
  let fixture: ComponentFixture<GuardarCliente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarCliente],
    }).compileComponents();

    fixture = TestBed.createComponent(GuardarCliente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
