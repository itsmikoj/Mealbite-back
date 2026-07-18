import { describe, it, expect } from "vitest";
import { loginSchema, registerSchema } from "@modules/auth/auth.schema";

describe("Auth Schemas", () => {
  describe("loginSchema", () => {
    it("should validate a correct login input", () => {
      const result = loginSchema.safeParse({
        email: "test@example.com",
        password: "password123",
      });
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const result = loginSchema.safeParse({
        email: "invalid-email",
        password: "password123",
      });
      expect(result.success).toBe(false);
    });

    it("should reject short password", () => {
      const result = loginSchema.safeParse({
        email: "test@example.com",
        password: "12345",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("registerSchema", () => {
    it("should validate a correct register input", () => {
      const result = registerSchema.safeParse({
        email: "test@example.com",
        password: "password123",
        name: "John",
        last_name: "Doe",
      });
      expect(result.success).toBe(true);
    });

    it("should reject missing fields", () => {
      const result = registerSchema.safeParse({
        email: "test@example.com",
      });
      expect(result.success).toBe(false);
    });

    it("should reject empty name", () => {
      const result = registerSchema.safeParse({
        email: "test@example.com",
        password: "password123",
        name: "",
        last_name: "Doe",
      });
      expect(result.success).toBe(false);
    });
  });
});
