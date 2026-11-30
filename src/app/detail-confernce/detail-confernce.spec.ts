import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailConfernce } from './detail-confernce';

describe('DetailConfernce', () => {
  let component: DetailConfernce;
  let fixture: ComponentFixture<DetailConfernce>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailConfernce],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailConfernce);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
