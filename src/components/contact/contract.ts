// Shared by the /api/contact route and the contact form so both enforce the same rules
export const LIMITS = { name: 100, email: 254, message: 5000 } as const;

export type ContactField = keyof typeof LIMITS;

export type ContactInput = Record<ContactField, string>;

export type ContactResponse = { message: string } | { error: string; field?: ContactField };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LABELS: Record<ContactField, string> = { name: "your name", email: "your email", message: "a message" };

// Returns the first problem with the input, or null when it is valid
export function validateContact(input: ContactInput): { error: string; field: ContactField } | null {
  for (const field of Object.keys(LIMITS) as ContactField[]) {
    const value = input[field];
    if (!value) return { field, error: `Please add ${LABELS[field]}.` };
    if (value.length > LIMITS[field]) return { field, error: `Please keep ${LABELS[field]} to ${LIMITS[field].toLocaleString("en-US")} characters or fewer.` };
  }
  if (!EMAIL.test(input.email)) return { field: "email", error: "Please enter a valid email address." };
  return null;
}
