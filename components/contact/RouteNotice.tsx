import Link from "next/link";
import { ArrowRightIcon } from "./Icons";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

type RouteNoticeProps = {
  current?: string;
  title: string;
  description?: string;
};

export function RouteNotice({
  current,
  title,
  description = "Only the Contact V2.1 source file was supplied for this conversion. This local route preserves the original navigation without creating a broken link; add the corresponding page content before publishing.",
}: RouteNoticeProps) {
  return (
    <>
      <SiteHeader current={current} />
      <main id="main" className="flex min-h-[55dvh] items-center bg-[#F5FAF8] px-6 py-24 text-[#0B1D21]">
        <div className="mx-auto w-full max-w-[760px]">
          <p className="mb-4 text-[13px] font-bold uppercase tracking-[0.2em] text-[#0D7E88]">THANOSQUITO WEBSITE</p>
          <h1 className="mb-6 text-[clamp(34px,5vw,54px)] font-extrabold leading-[1.1] tracking-[-0.02em]">{title}</h1>
          <p className="mb-9 max-w-[68ch] text-base leading-7 text-[#4F666A]">{description}</p>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-[#0D7E88] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0A666F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7E88]"
          >
            Return to Contact
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </main>
      <SiteFooter current={current} />
    </>
  );
}
