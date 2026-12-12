import { signIn } from "./actions";
export default async function LoginPage({ searchParams }: { searchParams: Promise<{error?: string}> }) {
  const params = await searchParams;
  return <main className="login panel">
    <div className="brand">SPOTLESS <span>SUPPORT</span></div>
    <h1>Admin sign in</h1>
    <p className="muted">Authorised support staff only.</p>
    {params.error && <p className="error">Sign-in failed. Check your credentials.</p>}
    <form action={signIn}>
      <input name="email" type="email" placeholder="Admin email" autoComplete="email" required />
      <input name="password" type="password" placeholder="Password" autoComplete="current-password" required />
      <button type="submit">Sign in</button>
    </form>
  </main>;
}