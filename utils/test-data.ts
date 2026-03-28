// ── Test Data Factory ──────────────────────────────────────────────────────────
// Centralised test data — avoids magic strings scattered across test files

export const TestUsers = {
  standard: {
    username: process.env.TEST_USERNAME || 'standard_user',
    password: process.env.TEST_PASSWORD || 'password123',
  },
  admin: {
    username: process.env.ADMIN_USERNAME || 'admin_user',
    password: process.env.ADMIN_PASSWORD || 'admin_pass',
  },
  locked: {
    username: 'locked_user',
    password: 'password123',
  },
} as const;

export const ApiEndpoints = {
  auth: {
    login:  '/api/auth/login',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
  },
  users: {
    list:   '/api/users',
    get:    (id: number) => `/api/users/${id}`,
    create: '/api/users',
    update: (id: number) => `/api/users/${id}`,
    delete: (id: number) => `/api/users/${id}`,
  },
} as const;

// ── Random data helpers ────────────────────────────────────────────────────────
export const generate = {
  email: () => `test-${Date.now()}@example.com`,
  username: () => `user_${Math.random().toString(36).slice(2, 8)}`,
  id: () => Math.floor(Math.random() * 10_000),
};
