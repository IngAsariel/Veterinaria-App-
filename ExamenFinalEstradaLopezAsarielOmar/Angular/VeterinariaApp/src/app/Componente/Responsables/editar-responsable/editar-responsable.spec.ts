import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarResponsable } from './editar-responsable';

describe('EditarResponsable', () => {
  let component: EditarResponsable;
  let fixture: ComponentFixture<EditarResponsable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarResponsable],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarResponsable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
