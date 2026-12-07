import Link from 'next/link';
import { createClient } from '../lib/supabase/server';

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Home</h1>
      {user ? (
        <p>Signed in as {user.email}</p>
      ) : (
        <p>
          Not signed in. <Link href="/login">Go to Login</Link>
        </p>
      )}
    </main>
  );
}
