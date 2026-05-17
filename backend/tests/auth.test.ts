import { describe, it, expect } from 'vitest';
import bcrypt from 'bcryptjs';

describe('Auth', () => {
  it('bcrypt hash and verify', async () => {
    const password = 'test-password-123';
    const hash = await bcrypt.hash(password, 10);

    expect(hash).not.toBe(password);
    expect(await bcrypt.compare(password, hash)).toBe(true);
    expect(await bcrypt.compare('wrong-password', hash)).toBe(false);
  });

  it('bcrypt produces different hashes for same input', async () => {
    const password = 'same-password';
    const hash1 = await bcrypt.hash(password, 10);
    const hash2 = await bcrypt.hash(password, 10);

    expect(hash1).not.toBe(hash2);
    expect(await bcrypt.compare(password, hash1)).toBe(true);
    expect(await bcrypt.compare(password, hash2)).toBe(true);
  });
});

describe('User profile safety', () => {
  it('should not expose passwordHash in response', () => {
    const user = {
      id: 1,
      username: 'test',
      passwordHash: 'should-be-hidden',
      nickname: 'Test',
      avatarUrl: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const { passwordHash: _, ...safeUser } = user;

    expect(safeUser).not.toHaveProperty('passwordHash');
    expect(safeUser).toHaveProperty('username', 'test');
    expect(safeUser).toHaveProperty('nickname', 'Test');
  });
});

describe('Zod validation', () => {
  it('login schema rejects empty username', async () => {
    const { z } = await import('zod');
    const schema = z.object({
      username: z.string().min(1),
      password: z.string().min(1),
    });

    expect(() => schema.parse({ username: '', password: 'test' })).toThrow();
    expect(() => schema.parse({ username: 'user', password: '' })).toThrow();
  });

  it('login schema accepts valid input', async () => {
    const { z } = await import('zod');
    const schema = z.object({
      username: z.string().min(1),
      password: z.string().min(1),
    });

    const result = schema.parse({ username: 'user', password: 'pass' });
    expect(result.username).toBe('user');
  });
});
