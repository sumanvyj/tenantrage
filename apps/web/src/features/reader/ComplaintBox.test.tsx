import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, test } from 'vitest';
import { tenantIssues, type Jurisdiction } from '@tenantrage/shared';
import { I18nProvider } from '../../i18n/I18nProvider.tsx';
import { en } from '../../i18n/messages/en.ts';
import { ComplaintBox } from './ComplaintBox.tsx';

const show = (text: string, place?: Jurisdiction) =>
  render(
    <I18nProvider initialLocale="en">
      <ComplaintBox
        issues={tenantIssues}
        place={place}
        text={text}
        setText={() => {}}
        onChoose={() => {}}
      />
    </I18nProvider>,
  );

const addressOf = (name: string) =>
  screen.getByRole('link', { name }).getAttribute('href');

describe('the eviction and lockout links under the complaint box', () => {
  test.each(['', '換鎖了', 'My deposit', 'x'.repeat(50), 'They evicted me.'])(
    'are there when the text is "%s"',
    (text) => {
      show(text);
      expect(addressOf(en.reader.gotPapers)).toBe(
        '/california/eviction-notice/',
      );
      expect(addressOf(en.reader.lockedOut)).toBe(
        '/california/lockout-or-threats/',
      );
    },
  );

  it("open the city's own guide on a city's page", () => {
    show('', 'SF');
    expect(addressOf(en.reader.gotPapers)).toBe(
      '/california/san-francisco/eviction-notice/',
    );
  });

  it('stay when a photo cannot be read', async () => {
    show('');
    fireEvent.change(screen.getByLabelText(en.reader.addLetterPhoto), {
      target: { files: [new File(['x'], 'x.txt')] },
    });
    await screen.findByText(new RegExp(en.reader.copyTip.slice(0, 20)));
    expect(addressOf(en.reader.gotPapers)).toBeTruthy();
  });
});
