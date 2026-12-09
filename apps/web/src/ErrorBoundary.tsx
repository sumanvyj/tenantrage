import { Component, useEffect, useRef, type ReactNode } from 'react';
import { useI18n } from './i18n/I18nProvider.tsx';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  failed: boolean;
}

/**
 * Catches render errors anywhere below it so a bug shows a message and a way
 * home instead of a blank page. Any hash change, or the home link, clears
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

  componentDidMount() {
    window.addEventListener('hashchange', this.reset);
  }

  componentWillUnmount() {
    window.removeEventListener('hashchange', this.reset);
  }

  componentDidCatch(error: unknown) {
    // Logged locally only: nothing is ever sent anywhere.
    console.error(error);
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
      {/* Already on #/ means no hashchange, so reset directly too. */}
      <a className="button" href="#/" onClick={onHome}>
        {t.error.link}
      </a>
    </main>
  );
}
