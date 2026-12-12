"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import { getAdvisoryDay } from "@/app/lib/uaSchedule";
import { BestSelvesActivity } from "./BestSelvesActivity";

const LOCKERS = [
  ["SC", "474"],
  ["GF", "475"],
  ["RH", "476"],
  ["AO", "477"],
  ["CW", "478"],
  ["CC", "479"],
  ["IM", "480"],
  ["ON", "481"],
  ["CP", "482"],
  ["AH", "483"],
] as const;

const MASS_SEATING_URL =
  "https://docs.google.com/spreadsheets/d/1uvD2PyJvUQRa7BvlVCOGNvgkafJ2ffy0hg1ooslDMJs/edit?gid=0#gid=0";
const HOMEWORK_SURVEY_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf4MQ7qur3Yo36E2bVbP0xRy1dNIy3YcqINwDXjfN6JEaot-A/viewform";
const SESSION_KEY = "advisory-access";

export function AdvisoryContent() {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [incorrect, setIncorrect] = useState(false);
  const [surveyOpen, setSurveyOpen] = useState(false);
  const surveyCloseRef = useRef<HTMLButtonElement>(null);
  const [day, setDay] = useState(() => getAdvisoryDay());

  useEffect(() => {
    const granted = sessionStorage.getItem(SESSION_KEY) === "granted";
    setUnlocked(granted);
    if (granted) setSurveyOpen(true);
    setDay(getAdvisoryDay());
  }, []);

  useEffect(() => {
    if (!surveyOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    surveyCloseRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSurveyOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [surveyOpen]);

  function unlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (passcode === "118") {
      sessionStorage.setItem(SESSION_KEY, "granted");
      setUnlocked(true);
      setIncorrect(false);
      setSurveyOpen(true);
      return;
    }

    setIncorrect(true);
  }

  if (!unlocked) {
    return (
      <section className="ua-card ua-shadow-soft my-6 flex flex-1 items-center justify-center px-6 py-10 sm:my-8 sm:px-12 sm:py-14">
        <form onSubmit={unlock} className="w-full max-w-sm text-center">
          <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800 uppercase">
            Passcode required
          </p>
          <h2 className="mt-2 font-serif text-3xl text-stone-900">
            Enter passcode
          </h2>
          <p className="mt-2 text-sm font-semibold text-[var(--ua-evergreen)]">
            <time dateTime={day.dateKey}>{day.dateLabel}</time>
            {day.cycleLabel ? (
              <>
                <span className="font-normal text-stone-500"> · </span>
                {day.cycleLabel}
              </>
            ) : null}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            This is a casual client-side gate for Advisory materials, not
            secure authentication.
          </p>
          <label
            htmlFor="advisory-passcode"
            className="mt-6 block text-left text-sm font-semibold text-stone-800"
          >
            Passcode
          </label>
          <input
            id="advisory-passcode"
            type="password"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={3}
            value={passcode}
            onChange={(event) => {
              setPasscode(event.target.value);
              setIncorrect(false);
            }}
            aria-invalid={incorrect}
            aria-describedby={incorrect ? "passcode-error" : undefined}
            className="mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-center text-xl tracking-[0.3em] text-stone-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 focus:outline-none"
          />
          {incorrect ? (
            <p id="passcode-error" role="alert" className="mt-2 text-sm text-red-700">
              That passcode is not correct.
            </p>
          ) : null}
          <button
            type="submit"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[var(--ua-evergreen)] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b4a33] focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2 focus:outline-none"
          >
            Open Advisory
          </button>
        </form>
      </section>
    );
  }

  return (
    <div className="my-6 flex flex-1 flex-col gap-5 sm:my-8">
      {surveyOpen ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 p-3 sm:items-center sm:p-6"
          onClick={() => setSurveyOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="homework-survey-dialog-title"
            className="ua-card ua-shadow-soft flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden !bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-emerald-900/10 px-5 py-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800 uppercase">
                  Advisory
                </p>
                <h2
                  id="homework-survey-dialog-title"
                  className="mt-1 font-serif text-2xl text-stone-900"
                >
                  Homework Check-In
                </h2>
              </div>
              <button
                ref={surveyCloseRef}
                type="button"
                onClick={() => setSurveyOpen(false)}
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--ua-evergreen)] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0b4a33] focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2 focus:outline-none"
              >
                Close
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="flex flex-col items-center px-5 pt-4">
                <Image
                  src="/media/advisory/homework-survey-qr.jpg"
                  alt="QR code for the homework survey"
                  width={240}
                  height={240}
                  className="h-48 w-48"
                />
                <p className="mt-2 text-center text-sm text-stone-600">
                  Scan the code, fill out the form below, or{" "}
                  <a
                    href={HOMEWORK_SURVEY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--ua-evergreen)] underline decoration-emerald-700/30 underline-offset-4 hover:decoration-emerald-700"
                  >
                    open it in a new tab
                  </a>
                  .
                </p>
              </div>
              <iframe
                title="Homework survey"
                src={`${HOMEWORK_SURVEY_URL}?embedded=true`}
                className="mt-3 h-[70vh] w-full border-0"
              />
            </div>
          </div>
        </div>
      ) : null}

      <section
        className="ua-card ua-shadow-soft px-6 py-6 text-center sm:px-8"
        aria-labelledby="homework-survey-heading"
      >
        <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800 uppercase">
          Advisory
        </p>
        <h2
          id="homework-survey-heading"
          className="mt-1 font-serif text-2xl text-stone-900 sm:text-3xl"
        >
          Homework Check-In
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
          Scan the code with your phone, or open the survey here.
        </p>
        <Image
          src="/media/advisory/homework-survey-qr.jpg"
          alt="QR code for the homework survey"
          width={320}
          height={320}
          priority
          className="mx-auto mt-4 h-64 w-64 sm:h-72 sm:w-72"
        />
        <button
          type="button"
          onClick={() => setSurveyOpen(true)}
          className="mt-4 inline-flex items-center justify-center rounded-full bg-[var(--ua-evergreen)] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b4a33] focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2 focus:outline-none"
        >
          Open survey
        </button>
      </section>

      <section
        aria-label="Notices"
        className="ua-card ua-shadow-soft divide-y divide-emerald-900/8 overflow-hidden text-sm"
      >
        <p className="flex items-center gap-2.5 px-4 py-2.5 text-stone-700 sm:px-5">
          <span aria-hidden className="shrink-0 text-base leading-none">🩺</span>
          <span className="font-semibold text-stone-900">Health forms due</span>
        </p>
        <p className="flex items-center gap-2.5 px-4 py-2.5 text-stone-700 sm:px-5">
          <span aria-hidden className="shrink-0 text-base leading-none">🫖</span>
          <span>Don&rsquo;t leave belongings in the Tea Room.</span>
        </p>
        <p className="flex items-center gap-2.5 px-4 py-2.5 text-stone-700 sm:px-5">
          <span aria-hidden className="shrink-0 text-base leading-none">🧹</span>
          <span>Help keep our campus clean.</span>
        </p>
      </section>

      <section
        className="ua-card ua-shadow-soft overflow-hidden"
        aria-labelledby="day-schedule-heading"
      >
        <div className="border-b border-emerald-800/15 bg-[linear-gradient(135deg,#eef5ef_0%,#f7f4ec_100%)] px-5 py-4 sm:px-7 sm:py-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800 uppercase">
            Advisory · Schedule
          </p>
          <div className="mt-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2
              id="day-schedule-heading"
              className="font-serif text-2xl leading-tight text-stone-900 sm:text-3xl"
            >
              {day.cycleLabel ?? "Schedule"}
            </h2>
            <time
              dateTime={day.dateKey}
              className="shrink-0 text-sm font-semibold text-stone-700 sm:text-base"
            >
              {day.dateLabel}
            </time>
          </div>
        </div>

        {day.rows ? (
          <ol className="divide-y divide-emerald-900/8 px-3 py-2 sm:px-4">
            {day.rows.map((item) => (
              <li
                key={`${item.time}-${item.title}`}
                className="grid grid-cols-[6.5rem_1fr] gap-3 px-2 py-2.5 sm:grid-cols-[7.5rem_1fr] sm:gap-4 sm:px-3 sm:py-3"
              >
                <time className="pt-0.5 text-sm font-bold tabular-nums text-[var(--ua-evergreen)] sm:text-base">
                  {item.time}
                </time>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-stone-900 sm:text-base">
                    {item.title}
                  </p>
                  {item.nested ? (
                    <ul className="mt-2 space-y-1.5">
                      {item.nested.map((row) => (
                        <li
                          key={row.label}
                          className="rounded-lg bg-emerald-50/80 px-2.5 py-1.5 text-xs text-stone-700 ring-1 ring-emerald-800/10 sm:text-sm"
                        >
                          <span className="font-semibold text-stone-900">
                            {row.label}
                          </span>
                          <span className="mt-0.5 block tabular-nums text-emerald-900/80">
                            {row.time}
                          </span>
                          {row.detail ? (
                            <span className="mt-0.5 block text-stone-600">
                              {row.detail}
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="px-5 py-4 text-sm text-stone-600 sm:px-7">
            {day.notes ?? "No numbered cycle day today."}
          </p>
        )}
        <p className="border-t border-emerald-900/8 px-5 py-3 text-xs text-stone-500 sm:px-7">
          {day.dropped
            ? `Regular bell schedule. ${day.dropped} Block does not meet.`
            : day.notes
              ? day.notes
              : "Regular bell schedule."}
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <section
          className="ua-card ua-shadow-soft flex px-6 py-8 sm:px-8 sm:py-10"
          aria-labelledby="ursuline-prayer-heading"
        >
          <div className="mx-auto w-full max-w-xl text-center">
            <h2
              id="ursuline-prayer-heading"
              className="font-serif text-2xl text-stone-900 sm:text-3xl"
            >
              Ursuline Prayer
            </h2>
            <blockquote className="mt-5 space-y-3 font-serif text-lg leading-relaxed text-stone-800 sm:text-xl sm:leading-relaxed">
              <p>
                Gracious God, let us remain in harmony, united together all of one
                heart and one will.
              </p>
              <p>
                Let us be bound to one another by the bond of love, respecting
                each other, helping each other, and bearing with each other in
                Jesus Christ.
              </p>
              <p>
                For if we try to be like this, without any doubt, the Lord God
                will be in our midst.
              </p>
              <p className="pt-1 font-semibold text-[var(--ua-evergreen)]">
                Amen.
              </p>
            </blockquote>
          </div>
        </section>

        <section
          className="ua-card ua-shadow-soft flex px-6 py-8 sm:px-8 sm:py-10"
          aria-labelledby="pledge-heading"
        >
          <div className="mx-auto w-full max-w-xl text-center">
            <div className="flex items-center justify-center gap-3">
              <Image
                src="/media/branded/us-flag.svg"
                alt="American flag"
                width={56}
                height={30}
                className="h-7 w-12 shrink-0 rounded-sm shadow-sm ring-1 ring-stone-300/70 sm:h-8 sm:w-14"
              />
              <h2
                id="pledge-heading"
                className="font-serif text-2xl text-stone-900 sm:text-3xl"
              >
                Pledge of Allegiance
              </h2>
            </div>
            <blockquote className="mt-5 font-serif text-lg leading-relaxed text-stone-800 sm:text-xl sm:leading-relaxed">
              <p>
                I pledge allegiance to the Flag of the United States of America,
                and to the Republic for which it stands, one Nation under God,
                indivisible, with liberty and justice for all.
              </p>
            </blockquote>
          </div>
        </section>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <a
          href={MASS_SEATING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ua-card ua-shadow-soft flex flex-col overflow-hidden p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
          aria-label="Open the Mass seating chart in Google Sheets"
        >
          <p className="text-xs font-semibold tracking-[0.16em] text-emerald-800 uppercase">
            Chapel
          </p>
          <h2 className="mt-1 font-serif text-2xl text-stone-900 sm:text-3xl">
            Mass Seating Chart
          </h2>
          <Image
            src="/media/advisory/mass-seating-chart.svg"
            alt=""
            width={640}
            height={220}
            className="mt-3 w-full rounded-xl ring-1 ring-stone-200"
          />
          <span className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[var(--ua-evergreen)] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0b4a33]">
            Open seating chart ↗
          </span>
        </a>

        <section
          className="ua-card ua-shadow-soft p-6 sm:p-8"
          aria-labelledby="locker-heading"
        >
          <h2 id="locker-heading" className="font-serif text-3xl text-stone-900">
            Locker Assignments
          </h2>
          <table className="mt-5 w-full max-w-md border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-emerald-800 text-xs tracking-wide text-stone-600 uppercase">
                <th scope="col" className="px-2 py-2 font-semibold">
                  Initials
                </th>
                <th scope="col" className="px-2 py-2 text-right font-semibold">
                  Locker
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {LOCKERS.map(([initials, locker]) => (
                <tr key={locker}>
                  <th scope="row" className="px-2 py-2.5 font-semibold text-stone-900">
                    {initials}
                  </th>
                  <td className="px-2 py-2.5 text-right tabular-nums text-stone-700">
                    {locker}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <BestSelvesActivity />
    </div>
  );
}
