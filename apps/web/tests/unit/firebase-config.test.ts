import { afterEach, describe, expect, it, vi } from "vitest";
import { errorMessage } from "@/lib/api/http";
import { firebaseErrorMessage } from "@/lib/auth/errors";
import { FirebaseNotConfiguredError, firebaseConfigured, mainAuth, phoneProofAuth } from "@/lib/firebase/client";

/** A build without Firebase web config must say so plainly, never a generic error or env-var names. */
describe("Firebase not configured", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("sign-in and OTP throw a user-facing FirebaseNotConfiguredError", () => {
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "");
    vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "");
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(firebaseConfigured()).toBe(false);

    for (const get of [mainAuth, phoneProofAuth]) {
      let thrown: unknown;
      try {
        get();
      } catch (e) {
        thrown = e;
      }
      expect(thrown).toBeInstanceOf(FirebaseNotConfiguredError);
      const shown = "Sign-in isn't set up on this website yet. Please try again later.";
      expect(errorMessage(thrown)).toBe(shown); // login / create-password screens
      expect(firebaseErrorMessage(thrown)).toBe(shown); // phone / OTP screens
      expect(errorMessage(thrown)).not.toMatch(/NEXT_PUBLIC_/);
    }
    expect(consoleError).toHaveBeenCalledWith(expect.stringMatching(/NEXT_PUBLIC_FIREBASE_API_KEY/));
  });
});
