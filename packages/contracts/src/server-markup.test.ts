import { describe, expect, it } from 'vitest';
import { markupHtml, markupPlain, parseMarkup } from './server-markup.ts';

const ok = (input: string, allowLineBreaks = true) => {
  const parsed = parseMarkup(input, { allowLineBreaks });
  if (!parsed.ok) throw new Error(JSON.stringify(parsed.error));
  return parsed.value;
};
const fail = (input: string, allowLineBreaks = true) => {
  const parsed = parseMarkup(input, { allowLineBreaks });
  if (parsed.ok) throw new Error('expected an error');
  return parsed.error;
};

describe('server markup', () => {
  it('keeps valid markup and gives the visible text', () => {
    const value = ok("<gradient=#ff3b3b,#ffb03b><b>LUIS'S ISLAND</b></gradient> <wave>PvE</wave>", false);
    expect(value.markup).toBe("<gradient=#ff3b3b,#ffb03b><b>LUIS'S ISLAND</b></gradient> <wave>PvE</wave>");
    expect(value.plain).toBe("LUIS'S ISLAND PvE");
    expect(value.tags).toBe(3);
  });

  it('normalises tag names and values', () => {
    expect(ok('<B><COLOR=#ABC>x</COLOR></B>').markup).toBe('<b><color=#abc>x</color></b>');
  });

  it('turns Minecraft codes into tags', () => {
    expect(ok('&cRed &lbold&r plain').markup).toBe('<color=#ff5555>Red <b>bold</b></color> plain');
    expect(ok('<i>&aGreen</i> after').markup).toBe('<i><color=#55ff55>Green</color></i> after');
  });

  it('splits lines and refuses them where not allowed', () => {
    expect(ok('<rainbow>Weekly events</rainbow>\nNew players welcome').lines).toEqual([
      'Weekly events',
      'New players welcome',
    ]);
    expect(fail('a\nb', false)).toEqual({ code: 'line_break' });
  });

  it('rejects unknown, unbalanced, badly valued and too many tags', () => {
    expect(fail('<script>x</script>')).toEqual({ code: 'unknown_tag', tag: 'script' });
    expect(fail('<b>open')).toEqual({ code: 'unbalanced', tag: 'b' });
    expect(fail('<b><i>x</b></i>')).toEqual({ code: 'unbalanced', tag: 'b' });
    expect(fail('<color=red>x</color>')).toEqual({ code: 'bad_value', tag: 'color' });
    expect(fail('<gradient=#fff>x</gradient>')).toEqual({ code: 'bad_value', tag: 'gradient' });
    expect(fail('<b>x</b>'.repeat(65))).toEqual({ code: 'too_many_tags' });
  });

  it('treats a lone < as text and strips invisible characters', () => {
    expect(ok('I <3 PvE').plain).toBe('I <3 PvE');
    expect(ok(`a${String.fromCharCode(0x202e)}b`).plain).toBe('ab');
  });

  it('renders escaped HTML', () => {
    const html = markupHtml('<color=#ff0000>"<3"</color> <wave>hi</wave>');
    expect(html).toContain('<span style="color:#ff0000">&#34;&#60;3&#34;</span>');
    expect(html).toContain('<span class="rt-wave"><span class="rt-l" style="--i:0">h</span>');
    expect(markupPlain('<b>x</b>\n<i>y</i>')).toBe('x\ny');
  });
});
