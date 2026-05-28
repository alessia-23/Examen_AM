import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MultimediaEditPage } from './multimedia-edit.page';

describe('MultimediaEditPage', () => {
  let component: MultimediaEditPage;
  let fixture: ComponentFixture<MultimediaEditPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MultimediaEditPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
