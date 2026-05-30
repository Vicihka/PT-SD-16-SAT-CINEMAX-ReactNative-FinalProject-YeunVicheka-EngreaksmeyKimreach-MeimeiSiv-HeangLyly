const EMAIL_PATTERN =
  /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export const isValidEmail = (email: string) => {
  const normalizedEmail = normalizeEmail(email);
  const [localPart, domain] = normalizedEmail.split("@");

  return Boolean(
    localPart &&
      domain &&
      !normalizedEmail.includes("..") &&
      EMAIL_PATTERN.test(normalizedEmail),
  );
};

export const EMAIL_ERROR_MESSAGE =
  "Please enter a valid email address like name@gmail.com or name@school.edu";
