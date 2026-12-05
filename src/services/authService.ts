import { DEMO_USER } from '../data/demoData';
import type {
  AuthTokenResponse,
  LoginPayload,
  RegisterPayload,
  ServiceResult,
  User,
} from '../types';
import {
  ApiError,
  apiRequest,
  getStoredToken,
  getStoredUser,
  isBackendConfigured,
  setStoredToken,
  setStoredUser,
} from './apiClient';

function createSimulatedJwt(email: string): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      sub: email,
      mode: 'demo-preview',
      iat: Math.floor(Date.now() / 1000),
    })
  );
  return `demo.jwt.${header}.${payload}`;
}

export const authService = {
  async login(payload: LoginPayload): Promise<ServiceResult<AuthTokenResponse>> {
    if (isBackendConfigured()) {
      try {
        const response = await apiRequest<AuthTokenResponse>('/auth/login', {
          method: 'POST',
          body: JSON.stringify(payload),
          skipAuth: true,
        });
        setStoredToken(response.access_token);
        setStoredUser(response.user);
        return { data: response, dataSource: 'api' };
      } catch (error) {
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
          throw error;
        }
      }
    }

    // Demo session fallback when FastAPI is not connected
    const derivedName = payload.email
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());

    const user: User = {
      id: `demo-${Date.now()}`,
      fullName: derivedName || 'Guest',
      email: payload.email.trim(),
      accountRole: 'job_seeker',
      isDemoSession: true,
    };

    const simulated: AuthTokenResponse = {
      access_token: createSimulatedJwt(user.email),
      token_type: 'bearer',
      user,
    };

    setStoredToken(simulated.access_token);
    setStoredUser(simulated.user);

    return {
      data: simulated,
      dataSource: 'demo',
      notice: 'Signed in with a local JWT preview session (no live FastAPI server connected).',
    };
  },

  async register(payload: RegisterPayload): Promise<ServiceResult<AuthTokenResponse>> {
    if (isBackendConfigured()) {
      try {
        const response = await apiRequest<AuthTokenResponse>('/auth/register', {
          method: 'POST',
          body: JSON.stringify(payload),
          skipAuth: true,
        });
        setStoredToken(response.access_token);
        setStoredUser(response.user);
        return { data: response, dataSource: 'api' };
      } catch (error) {
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
          throw error;
        }
      }
    }

    const user: User = {
      id: `demo-${Date.now()}`,
      fullName: payload.fullName.trim(),
      email: payload.email.trim(),
      accountRole: payload.accountRole,
      isDemoSession: true,
    };

    const simulated: AuthTokenResponse = {
      access_token: createSimulatedJwt(user.email),
      token_type: 'bearer',
      user,
    };

    setStoredToken(simulated.access_token);
    setStoredUser(simulated.user);

    return {
      data: simulated,
      dataSource: 'demo',
      notice: 'Account created in local Demo Session mode until FastAPI is connected.',
    };
  },

  startDemoSession(): AuthTokenResponse {
    const simulated: AuthTokenResponse = {
      access_token: createSimulatedJwt(DEMO_USER.email),
      token_type: 'bearer',
      user: DEMO_USER,
    };
    setStoredToken(simulated.access_token);
    setStoredUser(DEMO_USER);
    return simulated;
  },

  async restoreSession(): Promise<{ user: User | null; token: string | null }> {
    const token = getStoredToken();
    const cachedUser = getStoredUser<User>();

    if (!token) {
      return { user: null, token: null };
    }

    if (isBackendConfigured() && !token.startsWith('demo.jwt.')) {
      try {
        const liveUser = await apiRequest<User>('/auth/me');
        setStoredUser(liveUser);
        return { user: liveUser, token };
      } catch {
        // Fall back to cached user if temporarily offline
      }
    }

    if (
      cachedUser &&
      (cachedUser.id === DEMO_USER.id ||
        cachedUser.email === 'maya.lin@university.edu' ||
        cachedUser.fullName === 'Maya Lin')
    ) {
      setStoredUser(DEMO_USER);
      return { user: DEMO_USER, token };
    }

    return { user: cachedUser, token };
  },

  logout() {
    setStoredToken(null);
    setStoredUser(null);
  },
};
