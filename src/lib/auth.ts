// Stub for JWT auth - replace with real implementation
// This will be called server-side to create/verify sessions

export async function signToken(payload: { userId: string; role: string }) {
  // TODO: Implement JWT signing
  return "demo-token";
}

export async function verifyToken(token: string) {
  // TODO: Implement JWT verification
  return { userId: "ADMIN", role: "ADMIN" };
}

export function getSession() {
  // TODO: Read from httpOnly cookie
  return null;
}

export function createSession(userId: string, role: string) {
  // TODO: Create httpOnly cookie with JWT
}

export function destroySession() {
  // TODO: Clear httpOnly cookie
}

export async function signIn(userId: string, password: string) {
  // Demo implementation
  if (password !== "demo123") {
    return { success: false, message: "Invalid password" };
  }
  
  if (userId === "ADMIN") {
    return { success: true, role: "ADMIN" };
  } else if (userId.startsWith("CUS-")) {
    return { success: true, role: "CUSTOMER" };
  }
  
  return { success: false, message: "User not found" };
}
