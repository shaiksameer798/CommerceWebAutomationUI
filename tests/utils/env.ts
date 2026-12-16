function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable ${name}. Set it in .env locally or as a GitHub Actions secret.`);
  }
  return value;
}

export const credentials = {
  get email() {
    return process.env.USER1_EMAIL ?? required('USER_EMAIL');
  },
  get password() {
    return process.env.USER1_PASSWORD ?? required('USER_PASSWORD');
  },
};
