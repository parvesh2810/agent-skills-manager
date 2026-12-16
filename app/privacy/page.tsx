import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Agent Skills Manager",
  description:
    "How Agent Skills Manager uses Google sign-in, stores your skills, and handles requests to delete your data.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-5 py-12 leading-7 sm:px-8">
      <header className="space-y-3 border-b border-base-300 pb-6">
        <h1 className="text-4xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-base-content/70">Last updated December 16, 2026</p>
        <p>
          Agent Skills Manager lets you create, manage, and publish AI agent
          skills. This policy explains what we collect when you sign in and
          what other people can see when you share a skill.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Signing in with Google</h2>
        <p>
          When you choose Continue with Google, we request your basic profile
          and email address. We check that Google has verified your email and
          store your Google account identifier, email address, and display name.
          We use the identifier to recognize you when you return and connect
          you to your saved skills.
        </p>
        <p>
          If Google provides no name, we use the part of your email address
          before the @ sign as your display name. We use Google tokens to
          verify your sign-in and do not save them in our database.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Your skills and public profile</h2>
        <p>
          We store each skill’s title, description, content, visibility, author,
          and creation and update dates. New skills have sharing turned on by
          default. Anyone can read a public skill and see your display name
          alongside it, including the name supplied by Google.
        </p>
        <p>
          Turn off public sharing before saving to keep a skill out of the
          public gallery. You can change visibility or delete a skill from
          your dashboard. Previously published copies may remain in caches
          or with people who saved them.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Account security and cookies</h2>
        <p>
          If you register with a password, we store your name, email address,
          and a password hash generated with bcrypt. We use HTTPS and a signed,
          HTTP-only session cookie containing your user ID, email address, and
          name to keep you signed in. Signing out clears this cookie.
        </p>
        <p>
          Google sign-in also uses temporary cookies to verify that the login
          started in your browser. We clear them when the sign-in finishes,
          and they expire after ten minutes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Services that process your data</h2>
        <p>
          Google handles Google sign-in. Vercel hosts the app and processes
          requests, and Neon stores account and skill records in PostgreSQL.
          Vercel Web Analytics helps us understand site usage through page
          views, referring sites, approximate location, and browser and device
          information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Retention and deletion</h2>
        <p>
          We keep account information, including the Google identifier for
          linked accounts, while your account exists. We keep skills until
          you delete them or the account is deleted. Deleting an account
          also removes its skills from our database.
        </p>
        <p>
          You can disconnect Agent Skills Manager in your{" "}
          <a className="link" href="https://myaccount.google.com/connections">
            Google Account connections
          </a>
          . Your saved account and skills remain in Agent Skills Manager
          until deleted.
        </p>
        <p>
          For privacy questions or to request deletion of your account and
          associated data, email{" "}
          <a className="link break-words" href="mailto:parvesh2810@gmail.com">
            parvesh2810@gmail.com
          </a>{" "}
          from the address associated with your account.
        </p>
      </section>
    </article>
  );
}
