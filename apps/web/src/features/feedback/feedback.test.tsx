import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App.tsx';
import { Feedback } from './Feedback.tsx';
import { I18nProvider } from '../../i18n/I18nProvider.tsx';
import {
  clearRecordedError,
  collectDebugInfo,
  feedbackIssueUrl,
  MAX_URL_LENGTH,
  recordError,
  REPO_URL,
} from './feedback.ts';

const paramsOf = (url: string) => new URL(url).searchParams;

beforeEach(() => {
  window.localStorage.clear();
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
});

afterEach(() => {
  clearRecordedError();
  vi.restoreAllMocks();
});

describe('collectDebugInfo', () => {
  it('names the guide but leaves out which plan, after the #', () => {
    window.history.replaceState(
      null,
      '',
      '/california/deposit-not-returned/#plan-2',
    );
    const info = collectDebugInfo('es');
    expect(info.view).toBe('plan');
    expect(info.guide).toBe('deposit-not-returned');
    expect(info.language).toBe('es');
    expect(JSON.stringify(info)).not.toContain('plan-2');
    expect(info.page).not.toContain('#');
  });

  it('never includes anything saved on the device', () => {
    window.localStorage.setItem('tenantrage.saved', 'Pat Tenant, 123 Main St');
    expect(JSON.stringify(collectDebugInfo('en'))).not.toContain('Pat');
  });

  it('includes the last error once there is one', () => {
    expect(collectDebugInfo('en').error).toBeUndefined();
    recordError(new Error('kaboom'));
    expect(collectDebugInfo('en').error).toMatch(/^kaboom/);
  });
});

describe('feedbackIssueUrl', () => {
  it('opens a new issue on the repo with the message and page info', () => {
    const url = feedbackIssueUrl(
      'The deadline looks wrong\nmore detail',
      collectDebugInfo('en'),
    );
    expect(url.startsWith(`${REPO_URL}/issues/new?`)).toBe(true);
    const params = paramsOf(url);
    expect(params.get('title')).toBe('Feedback: The deadline looks wrong');
    expect(params.get('body')).toContain('more detail');
    expect(params.get('body')).toContain('Language: en');
    expect(params.get('labels')).toBe('feedback');
  });

  it('leaves the page info out when not wanted', () => {
    const body = paramsOf(feedbackIssueUrl('hi')).get('body');
    expect(body).not.toContain('Page info');
  });

  it('cuts long messages to fit in a URL, in any script', () => {
    for (const char of ['a', '租']) {
      const url = feedbackIssueUrl(char.repeat(20000), collectDebugInfo('en'));
      expect(url.length).toBeLessThanOrEqual(MAX_URL_LENGTH);
      expect(paramsOf(url).get('body')).toContain('Page info');
    }
  });
});

describe('feedback button', () => {
  it('opens a form whose link carries the message', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Send feedback' }));
    const box = screen.getByRole('textbox', { name: /What went wrong/ });
    expect(box).toHaveFocus();
    fireEvent.change(box, { target: { value: 'Typo on the home page' } });
    const link = screen.getByRole('link', { name: 'Continue on GitHub' });
    expect(link).toHaveAttribute('target', '_blank');
    const params = paramsOf(link.getAttribute('href')!);
    expect(params.get('title')).toBe('Feedback: Typo on the home page');
    expect(params.get('body')).toContain('View: home');

    fireEvent.click(
      screen.getByRole('checkbox', { name: /Include page info/ }),
    );
    expect(
      paramsOf(
        screen
          .getByRole('link', { name: 'Continue on GitHub' })
          .getAttribute('href')!,
      ).get('body'),
    ).not.toContain('View: home');
  });

  it('closes on Escape and gives focus back', () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Send feedback' });
    fireEvent.click(toggle);
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(toggle).toHaveFocus();
  });

  it('is still there after a crash, and can report it', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const broken = {
      jurisdiction: 'CA',
      get title(): string {
        throw new Error('broken issue');
      },
    };
    render(<App issues={[broken as never]} />);
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Send feedback' }));
    expect(screen.getByText(/Last error: broken issue/)).toBeInTheDocument();
  });

  it('speaks the reader’s language', () => {
    render(
      <I18nProvider initialLocale="vi">
        <App />
      </I18nProvider>,
    );
    expect(
      screen.getByRole('button', { name: 'Gửi góp ý' }),
    ).toBeInTheDocument();
  });
});

describe('sending without a GitHub account', () => {
  const service = { url: '/api/feedback', siteKey: 'site-key' };
  let rendered: { sitekey: string; callback: (token: string) => void }[];
  let sent: { url: string; body: Record<string, unknown> }[];
  let reply: () => Response;

  beforeEach(() => {
    rendered = [];
    sent = [];
    reply = () =>
      Response.json(
        { url: 'https://github.com/sumanvyj/tenantrage/issues/9' },
        { status: 201 },
      );
    window.turnstile = {
      render: (_el, options) => {
        rendered.push(options);
        // Passes straight away, as the invisible check usually does.
        options.callback('token-1');
        return 'widget-1';
      },
      reset: () => {},
      remove: () => {},
    };
    vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
      sent.push({ url, body: JSON.parse(init.body as string) });
      return reply();
    });
  });

  afterEach(() => {
    delete window.turnstile;
    vi.unstubAllGlobals();
  });

  const openForm = async () => {
    render(<Feedback service={service} />);
    fireEvent.click(screen.getByRole('button', { name: 'Send feedback' }));
    await waitFor(() => expect(rendered).toHaveLength(1));
  };

  it('sends the report with the spam check token and shows the issue', async () => {
    await openForm();
    expect(rendered[0]!.sitekey).toBe('site-key');
    const send = screen.getByRole('button', { name: 'Send' });
    expect(send).toBeDisabled();
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'The deadline looks wrong' },
    });
    await act(async () => fireEvent.click(send));

    expect(sent).toHaveLength(1);
    expect(sent[0]!.url).toBe(service.url);
    expect(sent[0]!.body).toMatchObject({
      message: 'The deadline looks wrong',
      token: 'token-1',
      debug: { view: 'home', language: 'en' },
    });
    expect(
      await screen.findByText('Thanks! We got your feedback.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'See it on GitHub' }),
    ).toHaveAttribute(
      'href',
      'https://github.com/sumanvyj/tenantrage/issues/9',
    );
  });

  it('leaves the page info out when not wanted', async () => {
    await openForm();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'hi' } });
    fireEvent.click(
      screen.getByRole('checkbox', { name: /Include page info/ }),
    );
    await act(async () =>
      fireEvent.click(screen.getByRole('button', { name: 'Send' })),
    );
    expect(sent[0]!.body.debug).toBeUndefined();
  });

  it('offers GitHub when sending fails', async () => {
    reply = () => Response.json({ error: 'unavailable' }, { status: 502 });
    await openForm();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'hi' } });
    await act(async () =>
      fireEvent.click(screen.getByRole('button', { name: 'Send' })),
    );
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "We couldn't send that.",
    );
    expect(
      screen.getByRole('link', { name: /post it on GitHub yourself/ }),
    ).toHaveAttribute('href', expect.stringContaining('/issues/new?'));
    // What they wrote is kept, to try again.
    expect(screen.getByRole<HTMLTextAreaElement>('textbox').value).toBe('hi');
  });

  it('says to wait when rate limited', async () => {
    reply = () => Response.json({ error: 'too-many' }, { status: 429 });
    await openForm();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'hi' } });
    await act(async () =>
      fireEvent.click(screen.getByRole('button', { name: 'Send' })),
    );
    expect(await screen.findByRole('alert')).toHaveTextContent('Wait a minute');
  });
});
