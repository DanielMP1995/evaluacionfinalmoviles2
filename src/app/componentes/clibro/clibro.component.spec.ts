import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClibroComponent } from './clibro.component';

describe('ClibroComponent', () => {
  let component: ClibroComponent;
  let fixture: ComponentFixture<ClibroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClibroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClibroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
