import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content p-4">
      <aside>
        <p>
          Built with Next.js 16 + DaisyUI — Demonstrating SSG, SSR, ISR, and CSR
          patterns
        </p>
        <Link href="/privacy" className="link underline-offset-4">
          Privacy Policy
        </Link>
      </aside>
    </footer>
  );
}
