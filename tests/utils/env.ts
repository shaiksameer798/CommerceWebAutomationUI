function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Set it in .env locally or as a GitHub Actions secret.`);
  }
  return value;
}

export const credentials = {
  get email() {
    return required('USER_EMAIL');
  },
  get password() {
    return required('USER_PASSWORD');
  },
};
