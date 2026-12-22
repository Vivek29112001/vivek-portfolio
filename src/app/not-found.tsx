import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap section lost">
      <h1>This page doesn’t exist</h1>
      <p>The link may be old. Everything is on the home page.</p>
      <Link className="button" href="/">Go to the home page</Link>
    </main>
  );
}
