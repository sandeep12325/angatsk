import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalDetsilsComponent } from './personal-detsils.component';

describe('PersonalDetsilsComponent', () => {
  let component: PersonalDetsilsComponent;
  let fixture: ComponentFixture<PersonalDetsilsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalDetsilsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonalDetsilsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
