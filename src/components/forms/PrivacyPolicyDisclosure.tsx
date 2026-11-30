"use client";

import { useRef } from "react";
import { LegalDocument } from "@/components/sections/LegalDocument";
import { privacy } from "@/lib/content/privacy";

/** Native modal keeps policy access, focus and the unsubmitted form in place. */
export function PrivacyPolicyDisclosure() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="-my-2 inline-block min-h-11 py-2 font-semibold text-slate-700 underline underline-offset-2 hover:text-slate-900 focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#066a99] focus-visible:outline-none"
      >
        Privacy Policy
      </button>
      <dialog
        ref={dialog}
        aria-label="Privacy Policy"
        className="text-ink m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-[#f5fbff] p-0 text-left text-base shadow-xl backdrop:bg-slate-950/50 [&_article]:px-6 [&_article]:py-6 [&_article_h1]:text-3xl [&_article_h2]:text-xl"
      >
        <div className="sticky top-0 z-10 flex justify-end border-b border-slate-200 bg-[#f5fbff] px-4 py-2">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="min-h-11 rounded px-4 font-bold text-[#066a99] focus-visible:ring-2 focus-visible:ring-[#066a99] focus-visible:outline-none"
          >
            Close privacy policy
          </button>
        </div>
        <LegalDocument doc={privacy} />
      </dialog>
    </>
  );
}
