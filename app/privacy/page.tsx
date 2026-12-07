// CPSY 300 Team Project, Phase 3 — GIVEN TEMPLATE. YOUR TEAM COMPLETES IT.
// Replace EVERY [square-bracket] part with your own words, then delete the yellow box at the top.
// The brief (step 10) says what each part must say, and the report explains which law applies.
import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is run by Group 10 (Noah Greaves, Cody Davidson, Momen Hassan, Valentina Gil) as a student project at SAIT. Run as a business in Alberta, it would be subject to
        Alberta&apos;s Personal Information Protection Act (PIPA) and Canada&apos;s PIPEDA. PIPA applies since we are based in alberta and the reviews include identifying information. PIPEDA applies since the app may be accessed from elsewhere in Canada.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>This site collects Github usernames, review content and generated sentiment/key phrases, and cookies for sign in</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>Github is used for user sign in. Reviews are collected to give users access to feedback about each recipe. Sentiment and key phrases are used to simplify lots of reviews into a quickly digestible format. Cookies are used to keep login sessions without forcing logins for each page/request.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>Review sentiment and a few full review messages are displayed on the dashboard. Auth information is sent through github, which is based in the US. The data for this app is stored in West US 2 region (due to issues with azure student account), so all data leaves Canada. If azure worked properly, review and customer data would be stored in Canada</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>Reviews are kept until the project comes down at the end of the semester around Dec 18. Information in the logs is kept for 30 days.</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>If a review needs to be removed, it can be done by contacting site administrator at Noah.Greaves@edu.sait.ca</p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>If review data is leaked, it will be reported to users as soon as possible. Since no personal information other than Github usernames is collected, and the passwords associated would not be leaked as well, no extra action would be taken.</p>
      </section>
    </main>
  );
}
