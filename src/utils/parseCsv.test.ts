import { describe, expect, it } from 'vitest';
import parseCsv from './parseCsv';

describe('parseCsv', () => {
  it('splits rows and cells', () => {
    expect(parseCsv('english,spanish\nHello,Hola\n')).toEqual([
      ['english', 'spanish'],
      ['Hello', 'Hola'],
    ]);
  });

  it('keeps commas, doubled quotes and line breaks inside quoted cells', () => {
    expect(parseCsv('"Hello, ""friend""","Line one\nline two"')).toEqual([
      ['Hello, "friend"', 'Line one\nline two'],
    ]);
  });

  it('handles Windows line endings and leaves out blank rows', () => {
    expect(parseCsv('a,b\r\n\r\nc,d\r\n,\r\n')).toEqual([
      ['a', 'b'],
      ['c', 'd'],
    ]);
  });
});
