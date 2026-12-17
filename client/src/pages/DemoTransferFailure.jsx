import { AlertCircle, Clock3, Landmark } from "lucide-react";

const demoUser = {
  name: "Test Applicant",
  email: "transfer-demo@example.test",
  loanAmount: 50000,
  accountEnding: "1234",
};

export default function DemoTransferFailure() {
  return (
    <main className="min-h-screen bg-[#100d0d] px-4 py-10 text-slate-100 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <div
          role="alert"
          className="mb-6 rounded-xl border-2 border-amber-400 bg-amber-950/80 p-4 text-center text-sm font-black uppercase tracking-wide text-amber-200"
        >
          Demo only — no real transfer, loan, or blocked account
        </div>

        <section className="mb-6 rounded-2xl border border-slate-700 bg-slate-900 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-slate-800 p-3 text-slate-300">
              <Landmark aria-hidden="true" size={22} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Local test user
              </p>
              <h1 className="font-bold text-white">{demoUser.name}</h1>
              <p className="text-sm text-slate-400">{demoUser.email}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-300">
            Sample loan: ₹{demoUser.loanAmount.toLocaleString("en-IN")} · Test account ending in *{demoUser.accountEnding}
          </p>
        </section>

        <section className="rounded-3xl border border-red-400/60 bg-[#2b1d1d] p-6 shadow-2xl sm:p-8">
          <div className="mb-5 flex items-start gap-4">
            <AlertCircle
              aria-hidden="true"
              className="mt-1 shrink-0 text-red-400"
              size={28}
            />
            <div>
              <p className="text-sm font-extrabold uppercase tracking-wide text-red-300">
                Simulated failure reason: incorrect account details
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-red-950/70 px-3 py-1 text-xs font-bold text-red-200">
                <Clock3 aria-hidden="true" size={14} />
                Sample status for UI testing
              </span>
            </div>
          </div>

          <p className="text-base leading-8 text-slate-100 sm:text-lg">
            The automated fund transfer of{" "}
            <strong>₹{demoUser.loanAmount.toLocaleString("en-IN")}</strong> to
            the test account ending in <strong>*{demoUser.accountEnding}</strong>{" "}
            could not be processed due to incorrect account details. In this
            simulated scenario, the loan is shown as blocked. Reactivation may
            take approximately <strong>15–20 working days</strong>.
          </p>

          <p className="mt-4 text-base leading-7 text-slate-200">
            Alternatively, visit your nearest bank branch to verify your account
            details and request assistance with the account status.
          </p>

          <p className="mt-5 border-t border-red-300/20 pt-4 text-sm leading-6 text-slate-300">
            This is placeholder content for local visual testing only. No
            transaction was made, and this page does not verify or change any
            real account or loan status.
          </p>
        </section>

        <p className="mt-5 text-center text-xs text-slate-500">
          Available only in the local development server. This preview makes no
          API requests.
        </p>
      </div>
    </main>
  );
}
