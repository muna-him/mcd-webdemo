import type { User } from "@db/schema";

const mockUsers: Record<string, User> = {
  "admin-001": {
    id: 1,
    unionId: "admin-001",
    name: "Admin User",
    email: "admin@mcdavidson.com",
    avatar: null,
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignInAt: new Date(),
  },
  "user-001": {
    id: 2,
    unionId: "user-001",
    name: "Regular User",
    email: "user@mcdavidson.com",
    avatar: null,
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignInAt: new Date(),
  },
};

export function getMockUser(unionId: string): User | null {
  return mockUsers[unionId] || null;
}
