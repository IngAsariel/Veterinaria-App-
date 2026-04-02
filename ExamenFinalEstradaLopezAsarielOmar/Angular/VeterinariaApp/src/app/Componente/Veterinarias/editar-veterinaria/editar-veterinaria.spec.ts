import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarVeterinaria } from './editar-veterinaria';

describe('EditarVeterinaria', () => {
  let component: EditarVeterinaria;
  let fixture: ComponentFixture<EditarVeterinaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarVeterinaria],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarVeterinaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
