import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy policy | Ottoman Household Calendar",
  description: "How Ottoman Household Calendar accesses and uses Google data.",
  alternates: { canonical: "/household-calendar/privacy" },
  openGraph: {
    title: "Privacy policy | Ottoman Household Calendar",
    description: "How Ottoman Household Calendar accesses and uses Google data.",
    url: "/household-calendar/privacy",
  },
};

export default function HouseholdCalendarPrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
      <article className="space-y-6 rounded-2xl bg-white p-6 text-neutral-900 sm:p-10">
        <Link
          href="/household-calendar"
          className="font-semibold text-green-900 underline underline-offset-4"
        >
          Ottoman Household Calendar
        </Link>
        <h1 className="text-3xl font-bold sm:text-4xl">Privacy policy</h1>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Google data the app accesses</h2>
          <p>
            When you connect a Google account, the app uses your Google email
            address and account identifier to identify that connection. It reads
            calendar names and identifiers so you can choose which calendars
            appear. For selected calendars it reads event titles, start and end
            times, all-day dates, and occurrence information to keep the display
            up to date. It reads event descriptions, locations, and attendee
            display names, email addresses, and RSVP statuses for the event
            popup and to filter out events you declined.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Use, storage, and sharing</h2>
          <p>
            The app uses this information to show and refresh selected events on
            the private household display. The event popup shows the location,
            description, and attendees, when available. Attendees appear by
            display name or, when Google provides no name, their email
            address. Private, confidential, and busy-only events show Busy
            and hide these details. The app does not edit Google calendars or
            request dedicated meeting-link or attachment fields.
          </p>
          <p>
            Calendar snapshots are stored on the household server. The Google
            refresh token is encrypted at rest and used to maintain the
            connection. The app does not sell Google data or send it to
            advertisers, analytics services, or AI services. Authorized household
            users can see the selected events on their display. The app uses and
            transfers Google data in accordance with the{" "}
            <a
              href="https://developers.google.com/terms/api-services-user-data-policy"
              className="text-green-900 underline underline-offset-4"
            >
              Google API Services User Data Policy
            </a>
            , including its Limited Use requirements.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Removing access and data</h2>
          <p>
            Disconnect the account in the dashboard’s Settings to remove the
            saved Google authorization and its calendar data from the active
            app. Data may remain in protected household backups until those
            backups are removed. You can also revoke the app’s access through
            your Google Account.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Contact</h2>
          <p>
            Use the{" "}
            <Link href="/#contact" className="text-green-900 underline underline-offset-4">
              contact form
            </Link>{" "}
            to ask a question or request deletion of your information.
          </p>
        </section>
      </article>
    </div>
  );
}
