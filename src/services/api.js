// src/services/api.js
// Frontend-only placeholder service
// No backend, no fetch, no JWT, no Spring Boot

/**
 * Dummy SME login function (frontend only)
 * Simulates backend response with a small delay
 */
export function loginSme(payload) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'dummy-sme-token',
        user: {
          id: 1,
          email: payload.email,
          role: 'SME',
        },
      });
    }, 800);
  });
}

/**
 * Dummy User login function (frontend only)
 */
export function loginUser(payload) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: 'dummy-user-token',
        user: {
          id: 1,
          email: payload.email,
          role: 'USER',
        },
      });
    }, 800);
  });
}

/**
 * Dummy user profile endpoint
 */
export function getUserProfile() {
  return Promise.resolve({
    id: 1,
    email: 'demo@tcs.com',
    name: 'Demo User',
    role: 'USER',
  });
}

/**
 * Dummy logout function
 */
export function logout() {
  // No backend -> simply do nothing
  return true;
}
