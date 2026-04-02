import { describe, expect, it } from "vitest";

describe("Environment Secrets Validation", () => {
  it("should have GROQ_API_KEY configured", () => {
    const key = process.env.GROQ_API_KEY;
    expect(key).toBeDefined();
    expect(key?.length).toBeGreaterThan(0);
  });

  it("should have EMAIL configuration", () => {
    expect(process.env.EMAIL_HOST).toBeDefined();
    expect(process.env.EMAIL_PORT).toBeDefined();
    expect(process.env.EMAIL_USER).toBeDefined();
    expect(process.env.EMAIL_PASSWORD).toBeDefined();
  });

  it("should have BANK configuration", () => {
    expect(process.env.BANK_IBAN).toBeDefined();
    expect(process.env.BANK_BIC).toBeDefined();
    expect(process.env.BANK_BENEFICIARY).toBeDefined();
  });

  it("should have DATABASE_URL configured", () => {
    const dbUrl = process.env.DATABASE_URL;
    expect(dbUrl).toBeDefined();
    // Accepte PostgreSQL ou MySQL/TiDB
    expect(dbUrl).toMatch(/^(postgresql|mysql):/);
  });

  it("GROQ_API_KEY should be a valid format", () => {
    const key = process.env.GROQ_API_KEY;
    // Groq API keys typically start with 'gsk_' and are alphanumeric
    expect(key).toMatch(/^[a-zA-Z0-9_-]+$/);
  });

  it("EMAIL_PORT should be a valid port number", () => {
    const port = parseInt(process.env.EMAIL_PORT || "0");
    expect(port).toBeGreaterThan(0);
    expect(port).toBeLessThanOrEqual(65535);
  });

  it("BANK_IBAN should be in valid format", () => {
    const iban = process.env.BANK_IBAN;
    // IBAN format: 2 letters + 2 digits + alphanumeric
    expect(iban).toMatch(/^[A-Z]{2}[0-9]{2}[A-Z0-9]+$/);
  });

  it("BANK_BIC should be in valid format", () => {
    const bic = process.env.BANK_BIC;
    // BIC format: 8-11 caractères alphanumériques majuscules
    expect(bic).toMatch(/^[A-Z0-9]{8,11}$/);
  });
});
