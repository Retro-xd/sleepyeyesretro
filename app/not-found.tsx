import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] items-center pb-24 pt-36">
      <div className="wrap">
        <p className="voice text-[1.2rem] italic text-soft">Error 404, as the browser puts it.</p>
        <h1 className="display-1 mt-4">
          This page
          <br />
          <span className="italic">wandered off</span> to sleep.
        </h1>
        <p className="t-body mt-8 max-w-[44ch] text-soft">The work is still here, just not at this address. Give it a moment and try one of these instead.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">
            Back to the letter
          </Link>
          <Link href="/work" className="btn btn-ghost">
            See the work
          </Link>
        </div>
      </div>
    </section>
  );
}
