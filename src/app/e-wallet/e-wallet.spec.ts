import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EWallet } from './e-wallet';

describe('EWallet', () => {
  let component: EWallet;
  let fixture: ComponentFixture<EWallet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EWallet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EWallet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
