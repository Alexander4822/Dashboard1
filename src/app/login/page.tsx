export default function LoginPage() {
  return (
    <form action="/api/auth/login" method="post" className="card max-w-sm space-y-3">
      <h2 className="text-lg font-semibold">Login</h2>
      <input type="password" name="password" placeholder="Passwort" className="w-full rounded bg-slate-800 p-2" />
      <button className="rounded bg-blue-600 px-3 py-2">Anmelden</button>
    </form>
  );
}
