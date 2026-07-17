/**
 * Angular port of the StreamingText component (`./index.tsx`).
 *
 * Standalone component — import it directly into any Angular 17.1+ app:
 *
 * ```ts
 * import { StreamingTextComponent } from "./streaming-text.component";
 *
 * @Component({
 *   imports: [StreamingTextComponent],
 *   template: `<ui-streaming-text [text]="answer" />`
 * })
 * ```
 *
 * `shown` is a signal, so updates from the interval trigger change
 * detection under OnPush without zone.js involvement. Styles use
 * Angular's default emulated view encapsulation, matching Vue's
 * `scoped` attribute.
 */
import {
  ChangeDetectionStrategy,
  Component,
  input,
  type OnDestroy,
  type OnInit,
  signal,
} from "@angular/core";

@Component({
  selector: "ui-streaming-text",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p class="prose">{{ shown() }}<span
      class="caret"
      [class.caret-steady]="shown().length < text().length"
    ></span></p>`,
  styles: `
    .prose {
      font-size: 14px;
      line-height: 19px;
      color: #1a1a1a;
    }

    .caret {
      display: inline-block;
      width: 8px;
      height: 1.05em;
      margin-left: 2px;
      vertical-align: text-bottom;
      background: #0b0d12;
      animation: caret-blink 1s step-end infinite;
    }

    /* solid while streaming, blink only once idle */
    .caret-steady {
      animation: none;
      opacity: 1;
    }

    @keyframes caret-blink {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .caret {
        animation: none;
      }
    }

    @media (prefers-color-scheme: dark) {
      .prose {
        color: #f5f5f5;
      }

      .caret {
        background: #f5f5f5;
      }
    }
  `,
})
export class StreamingTextComponent implements OnInit, OnDestroy {
  readonly text = input.required<string>();

  protected readonly shown = signal("");

  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    let i = 0;
    this.intervalId = setInterval(() => {
      i += 2;
      this.shown.set(this.text().slice(0, i));
      if (i >= this.text().length) clearInterval(this.intervalId);
    }, 9);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
