export type UserRole = "PATIENT" | "DOCTOR" | "RECEPTIONIST";

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  token: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  password: string;
  email: string;
  role: UserRole;
  specialty?: string;
}

const TOKEN_KEY = "healthcare_token";
const USER_KEY = "healthcare_user";

// Mock users for demo
const MOCK_USERS: User[] = [
  { id: 1, username: "patient1", email: "patient@test.com", role: "PATIENT", token: "mock-jwt-patient" },
  { id: 2, username: "doctor1", email: "doctor@test.com", role: "DOCTOR", token: "mock-jwt-doctor" },
  { id: 3, username: "receptionist1", email: "reception@test.com", role: "RECEPTIONIST", token: "mock-jwt-receptionist" },
];

export const AuthService = {
  login(payload: LoginPayload): Promise<User> {
    const user = MOCK_USERS.find((u) => u.username === payload.username);
    if (user) {
      localStorage.setItem(TOKEN_KEY, user.token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return Promise.resolve(user);
    }
    return Promise.reject(new Error("Invalid credentials. Try: patient1, doctor1, or receptionist1"));
  },

  register(payload: RegisterPayload): Promise<User> {
    const newUser: User = {
      id: Date.now(),
      username: payload.username,
      email: payload.email,
      role: payload.role,
      token: `mock-jwt-${payload.role.toLowerCase()}-${Date.now()}`,
    };
    localStorage.setItem(TOKEN_KEY, newUser.token);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    return Promise.resolve(newUser);
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  getCurrentUser(): User | null {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  },
};
