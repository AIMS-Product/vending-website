import type { Metadata } from "next";
import { antonFont } from "@/app/fonts";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Your Location Checklist Is Ready",
  robots: { index: false, follow: false },
};

export default function LocationChecklistThankYouPage() {
  return (
    <main className={`${antonFont()} text-ink bg-[#f5fbff] py-20 lg:py-28`}>
      <Container className="max-w-3xl">
        <h1
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
          className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-black uppercase"
        >
          Your location checklist is ready.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">
          Print it for your next site visit. Record what you observe, what the
          property tells you and what you still need to verify.
        </p>
        <div className="mt-8">
          <Button
            href="/resources/before-you-say-yes-to-a-location.pdf"
            size="lg"
          >
            Download the PDF
          </Button>
        </div>
      </Container>
    </main>
  );
}
