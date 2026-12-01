import { resolveMx, resolve4, resolve6 } from "dns/promises";

const COMMON_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com",
  "gamil.co": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yhoo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "yahoo.cm": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outllok.com": "outlook.com",
  "outlook.con": "outlook.com",
  "iclod.com": "icloud.com",
  "icoud.com": "icloud.com",
  "icloud.con": "icloud.com",
};

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.net",
  "guerrillamail.org",
  "sharklasers.com",
  "grr.la",
  "10minutemail.com",
  "10minutemail.net",
  "tempmail.com",
  "temp-mail.org",
  "temp-mail.io",
  "yopmail.com",
  "yopmail.fr",
  "yopmail.net",
  "trashmail.com",
  "trashmail.net",
  "fakeinbox.com",
  "throwawaymail.com",
  "dispostable.com",
  "getnada.com",
  "nada.email",
  "maildrop.cc",
  "mailnesia.com",
  "mintemail.com",
  "mohmal.com",
  "emailondeck.com",
  "getairmail.com",
  "burnermail.io",
  "mytemp.email",
  "tempr.email",
  "discard.email",
  "example.com",
  "example.org",
  "example.net",
  "test.com",
]);

const STRICT_EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export interface EmailValidationResult {
  valid: boolean;
  error?: string;
}

export async function validateEmailAddress(rawEmail: string): Promise<EmailValidationResult> {
  const email = rawEmail.trim().toLowerCase();

  if (!email || email.length > 150 || !STRICT_EMAIL_REGEX.test(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const [localPart, domain] = email.split("@");
  if (!localPart || !domain || localPart.length > 64 || localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..")) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const tld = domain.split(".").pop() || "";
  if (tld.length < 2 || !/^[a-z]+$/.test(tld)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  // 1. Catch common domain typos
  if (COMMON_TYPOS[domain]) {
    return {
      valid: false,
      error: `Did you mean ${localPart}@${COMMON_TYPOS[domain]}? Please check your email spelling.`,
    };
  }

  // 2. Block disposable / temporary / test email domains
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      error: "Temporary or disposable email addresses are not allowed. Please use your real email so you can receive venue details.",
    };
  }

  // 3. Verify the domain has active MX records (can actually receive emails)
  try {
    const mxRecords = await resolveMx(domain);
    if (mxRecords && mxRecords.length > 0) {
      return { valid: true };
    }
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    // Domain definitely doesn't exist or has no mail records
    if (code === "ENOTFOUND" || code === "ENODATA" || code === "NXDOMAIN") {
      // Fallback: RFC 5321 allows A/AAAA record if no MX record exists
      try {
        const aRecords = await resolve4(domain).catch(() => []);
        const aaaaRecords = await resolve6(domain).catch(() => []);
        if (aRecords.length > 0 || aaaaRecords.length > 0) {
          return { valid: true };
        }
      } catch {
        // fall through to invalid
      }
      return {
        valid: false,
        error: "This email domain does not appear to exist or cannot receive emails. Please check and try again.",
      };
    }
    // For transient DNS timeouts (ETIMEOUT/ESERVFAIL), don't block legitimate users
    console.warn(`DNS lookup warning for ${domain}:`, code);
  }

  return { valid: true };
}

