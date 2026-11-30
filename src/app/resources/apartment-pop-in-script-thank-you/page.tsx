import type { Metadata } from "next";
import { antonFont } from "@/app/fonts";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Your Apartment Pop-In Script Is Ready",
  robots: { index: false, follow: false },
};

export default function ApartmentPopInScriptThankYouPage() {
  return (
    <main className={`${antonFont()} text-ink bg-[#f5fbff] py-20 lg:py-28`}>
      <Container className="max-w-3xl">
        <h1
          style={{ fontFamily: "var(--font-anton), sans-serif" }}
          className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] font-black uppercase"
        >
          Your apartment pop-in script is ready.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700">
          Read through the opening, adapt it to the service you offer, and take
          the discovery questions to your next location conversation.
        </p>
        <div className="mt-8">
          <Button href="/resources/apartment-pop-in-script.pdf" size="lg">
            Download the PDF
          </Button>
        </div>
      </Container>
    </main>
  );
}
