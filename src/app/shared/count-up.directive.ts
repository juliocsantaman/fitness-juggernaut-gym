import {
  Directive,
  ElementRef,
  Input,
  OnInit,
  OnDestroy,
  inject,
} from '@angular/core';

/**
 * Anima un contador numérico de 0 hasta `countTo` cuando entra en pantalla.
 * Uso: <span [countUp]="500" suffix="+"></span>
 */
@Directive({
  selector: '[countUp]',
  standalone: true,
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input('countUp') countTo = 0;
  @Input() duration = 1800;
  @Input() suffix = '';
  @Input() prefix = '';

  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;
  private frame?: number;

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;
    node.textContent = `${this.prefix}0${this.suffix}`;

    if (typeof IntersectionObserver === 'undefined') {
      this.animate();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.animate();
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    this.observer.observe(node);
  }

  private animate(): void {
    const node = this.el.nativeElement as HTMLElement;
    const start = performance.now();
    const end = this.countTo;

    const step = (now: number) => {
      const progress = Math.min((now - start) / this.duration, 1);
      // easeOutExpo para un arranque rápido y frenado suave
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const value = Math.round(eased * end);
      node.textContent = `${this.prefix}${value.toLocaleString('es-ES')}${this.suffix}`;
      if (progress < 1) {
        this.frame = requestAnimationFrame(step);
      }
    };
    this.frame = requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame) cancelAnimationFrame(this.frame);
  }
}
