import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuardarVeterinaria } from './guardar-veterinaria';

describe('GuardarVeterinaria', () => {
  let component: GuardarVeterinaria;
  let fixture: ComponentFixture<GuardarVeterinaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuardarVeterinaria],
    }).compileComponents();

    fixture = TestBed.createComponent(GuardarVeterinaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
