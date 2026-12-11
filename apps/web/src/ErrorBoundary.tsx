import { Component, useEffect, useRef, type ReactNode } from 'react';
import { recordError } from './features/feedback/feedback.ts';
import { useHref, useI18n } from './i18n/I18nProvider.tsx';
import { onRouteChange } from './lib/routing.ts';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  failed: boolean;
}

/**
 * Catches render errors anywhere below it so a bug shows a message and a way
 * home instead of a blank page. Moving to any page, or the home link, clears
 * the error and renders the app again.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { failed: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true };
  }

  private stopListening?: () => void;

  componentDidMount() {
    this.stopListening = onRouteChange(this.reset);
  }

  componentWillUnmount() {
    this.stopListening?.();
  }

  componentDidCatch(error: unknown) {
    // Logged locally only. The feedback form can include it, but only if
    // the reader chooses to send a report.
    console.error(error);
    recordError(error);
  }

  reset = () => {
    if (this.state.failed) this.setState({ failed: false });
  };

  render() {
    return this.state.failed ? (
      <ErrorPage onHome={this.reset} />
    ) : (
      this.props.children
    );
  }
}

function ErrorPage({ onHome }: { onHome: () => void }) {
  const { t } = useI18n();
  const href = useHref();
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    document.title = t.meta.pageTitle(t.error.title);
    heading.current?.focus();
  }, [t]);

  return (
    <main id="main" className="site-main">
      <h1 className="page-title" tabIndex={-1} ref={heading}>
        {t.error.title}
      </h1>
      <p>{t.error.text}</p>
      {/* Already home means no route change, so reset directly too. */}
      <a className="button" href={href({ name: 'home' })} onClick={onHome}>
        {t.error.link}
      </a>
    </main>
  );
}
