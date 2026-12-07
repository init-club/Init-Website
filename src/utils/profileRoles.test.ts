import { describe, expect, it } from 'vitest';
import { getRoleTag } from './profileRoles';

describe('getRoleTag', () => {
  it('defaults to Member', () => {
    expect(getRoleTag({})).toEqual({ key: 'member', label: 'Member', extraTitle: null });
  });

  it('uses Core when the core flag is set', () => {
    expect(getRoleTag({ is_core_member: true }).label).toBe('Core');
  });

  it('detects President and Head from the custom title, case-insensitively', () => {
    expect(getRoleTag({ custom_title: 'PRESIDENT' }).key).toBe('president');
    expect(getRoleTag({ custom_title: 'Design Head' })).toMatchObject({ key: 'head', extraTitle: 'Design Head' });
  });

  it('ranks President above Head and Head above Core', () => {
    expect(getRoleTag({ custom_title: 'President', is_core_member: true }).key).toBe('president');
    expect(getRoleTag({ custom_title: 'Head of Web', is_core_member: true }).key).toBe('head');
  });

  it('keeps unrelated custom titles as a secondary label', () => {
    expect(getRoleTag({ custom_title: 'Bug Hunter' })).toEqual({ key: 'member', label: 'Member', extraTitle: 'Bug Hunter' });
  });
});
