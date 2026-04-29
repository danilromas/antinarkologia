import { neon } from '@neondatabase/serverless';

const NEON_DATABASE_URL = import.meta.env.VITE_NEON_DATABASE_URL as string | undefined;

export type ClientAccount = {
  id: string;
  email: string;
  fullName?: string | null;
  phone?: string | null;
};

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const bytes = Array.from(new Uint8Array(digest));
  return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
}

function getClient() {
  if (!NEON_DATABASE_URL) {
    throw new Error('VITE_NEON_DATABASE_URL is not configured');
  }
  return neon(NEON_DATABASE_URL);
}

async function hashPassword(password: string, salt: string) {
  return sha256Hex(`${salt}:${password}`);
}

export async function loginClient(email: string, password: string): Promise<ClientAccount> {
  const sql = getClient();
  const normalizedEmail = email.trim().toLowerCase();
  const rows = await sql<
    Array<{
      id: string;
      email: string;
      password_salt: string;
      password_hash: string;
      full_name: string | null;
      phone: string | null;
    }>
  >`
    select id, email, password_salt, password_hash, full_name, phone
    from client_accounts
    where email = ${normalizedEmail}
    limit 1
  `;

  if (rows.length === 0) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const row = rows[0];
  const expectedHash = await hashPassword(password, row.password_salt);
  if (expectedHash !== row.password_hash) {
    throw new Error('INVALID_CREDENTIALS');
  }

  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    phone: row.phone
  };
}

export async function ensureClientAccount(params: {
  email: string;
  password: string;
  fullName: string;
  phone: string;
}): Promise<ClientAccount> {
  const { email, password, fullName, phone } = params;
  const normalizedEmail = email.trim().toLowerCase();
  const sql = getClient();

  const existing = await sql<
    Array<{
      id: string;
      password_salt: string;
      password_hash: string;
    }>
  >`
    select id, password_salt, password_hash
    from client_accounts
    where email = ${normalizedEmail}
    limit 1
  `;

  if (existing.length > 0) {
    const row = existing[0];
    const expectedHash = await hashPassword(password, row.password_salt);
    if (expectedHash !== row.password_hash) {
      throw new Error('INVALID_PASSWORD');
    }

    await sql`
      update client_accounts
      set full_name = ${fullName}, phone = ${phone}, updated_at = now()
      where id = ${row.id}
    `;

    return { id: row.id, email: normalizedEmail, fullName, phone };
  }

  const id = crypto.randomUUID();
  const salt = crypto.randomUUID();
  const passwordHash = await hashPassword(password, salt);

  await sql`
    insert into client_accounts (id, email, password_salt, password_hash, full_name, phone)
    values (${id}, ${normalizedEmail}, ${salt}, ${passwordHash}, ${fullName}, ${phone})
  `;

  return { id, email: normalizedEmail, fullName, phone };
}

export async function updateClientProfile(
  id: string,
  params: { fullName: string; phone: string }
): Promise<void> {
  const sql = getClient();
  await sql`
    update client_accounts
    set full_name = ${params.fullName}, phone = ${params.phone}, updated_at = now()
    where id = ${id}
  `;
}

export async function getClientProfileById(id: string): Promise<ClientAccount> {
  const sql = getClient();
  const rows = await sql<
    Array<{
      id: string;
      email: string;
      full_name: string | null;
      phone: string | null;
    }>
  >`
    select id, email, full_name, phone
    from client_accounts
    where id = ${id}
    limit 1
  `;

  if (rows.length === 0) {
    throw new Error('CLIENT_NOT_FOUND');
  }

  const row = rows[0];
  return { id: row.id, email: row.email, fullName: row.full_name, phone: row.phone };
}

