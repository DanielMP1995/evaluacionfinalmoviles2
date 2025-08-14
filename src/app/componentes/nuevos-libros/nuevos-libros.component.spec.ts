import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevosLibrosComponent } from './nuevos-libros.component';

describe('NuevosLibrosComponent', () => {
  let component: NuevosLibrosComponent;
  let fixture: ComponentFixture<NuevosLibrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevosLibrosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuevosLibrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
