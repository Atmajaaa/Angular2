import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Footerr } from './footerr';

describe('Footerr', () => {
  let component: Footerr;
  let fixture: ComponentFixture<Footerr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footerr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Footerr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
