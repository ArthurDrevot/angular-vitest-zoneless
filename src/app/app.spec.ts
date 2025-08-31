import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', async () => {
    // Given
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    // When
    await fixture.whenStable();

    // Then
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    // Given
    const fixture = TestBed.createComponent(App);

    // When
    await fixture.whenStable();

    // Then
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, angular-vitest-zoneless');
  });
});
