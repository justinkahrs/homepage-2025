import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ottoman Household Calendar",
  description: "Information about the private Ottoman Household Calendar dashboard.",
  alternates: { canonical: "/household-calendar" },
  openGraph: {
    title: "Ottoman Household Calendar",
    description: "A private dashboard for calendars, groceries, and to-dos.",
    url: "/household-calendar",
  },
};

export default function HouseholdCalendarPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16 sm:py-24">
      <article className="space-y-5 rounded-2xl bg-white p-6 text-neutral-900 sm:p-10">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Ottoman Household Calendar
        </h1>
        <p className="text-lg">
          A private household dashboard for a wall-mounted tablet. It brings
          together selected calendars, shared groceries, and to-do lists.
        </p>
        <p>
          If an account owner connects Google Calendar, the dashboard reads the
          account’s calendar list and shows event titles and times from the
          calendars selected for the household display. Google Calendar access
          is read-only.
        </p>
        <p>
          Household members use the dashboard on their private network. This
          public page explains the app and its use of Google data.
        </p>
        <p>
          <Link
            href="/household-calendar/privacy"
            className="font-semibold text-green-900 underline underline-offset-4"
          >
            Privacy policy
          </Link>
        </p>
      </article>
    </div>
  );
}
