/**
 * Angular port of the Shimmer component (`./index.tsx`).
 *
 * Standalone component — import it directly into any Angular 17+ app:
 *
 * ```ts
 * import { ShimmerComponent } from "./shimmer.component";
 *
 * @Component({
 *   imports: [ShimmerComponent],
 *   template: `<ui-shimmer />` // or <ui-shimmer>Loading</ui-shimmer>
 * })
 * ```
 *
 * Styles use Angular's default emulated view encapsulation, which scopes
 * them to this component the same way Vue's `scoped` attribute does.
 */
import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
  selector: "ui-shimmer",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="shimmer"><ng-content>Thinking</ng-content></span>`,
  styles: `
    .shimmer {
      font-size: 13px;
      line-height: 18px;
      font-weight: 500;
      color: transparent;
      -webkit-text-fill-color: transparent;
      background: linear-gradient(
        90deg,
        #a1a1a1 0%,
        #a1a1a1 30%,
        rgba(161, 161, 161, 0.45) 45%,
        rgba(161, 161, 161, 0.45) 55%,
        #a1a1a1 70%,
        #a1a1a1 100%
      );
      background-size: 300% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      animation: label-shine 2.25s cubic-bezier(0.25, 0.1, 0.25, 1) infinite;
    }

    @keyframes label-shine {
      0%,
      18% {
        background-position: 100% 0;
      }
      82%,
      100% {
        background-position: 0% 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .shimmer {
        animation: none;
        background-position: 0% 0;
      }
    }
  `,
})
export class ShimmerComponent {}
