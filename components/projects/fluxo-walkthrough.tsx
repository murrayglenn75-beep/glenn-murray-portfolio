export const fluxoWalkthroughId = "transfer-walkthrough";

export function FluxoWalkthrough() {
  return (
    <section
      id={fluxoWalkthroughId}
      aria-labelledby="transfer-walkthrough-title"
      className="scroll-mt-24 border-b border-white/[0.07] bg-white/[0.015]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-9 md:px-10 md:py-14 lg:px-16">
        <p className="eyebrow">45-second walkthrough · no audio</p>
        <h2 id="transfer-walkthrough-title" className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Transfer review to receipt
        </h2>
        <p id="transfer-walkthrough-description" className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
          Recorded in a local sandbox on the <a href="https://github.com/murrayglenn75-beep/fluxo/pull/62" className="font-semibold text-sky-300 underline underline-offset-2">Fluxo release candidate</a>. See the review screen, receipt and activity log. No real money moves.
        </p>
        <div className="mt-6 grid items-start gap-6 md:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
          <video
            controls
            playsInline
            preload="none"
            poster="/demos/fluxo-transfer.webp"
            aria-labelledby="transfer-walkthrough-title"
            aria-describedby="transfer-walkthrough-description"
            className="mx-auto aspect-[8/15] w-full max-w-[26rem] rounded-xl border border-white/10 bg-slate-950 object-contain md:mx-0"
          >
            <source src="/demos/fluxo-transfer.mp4" type="video/mp4" />
            <track kind="captions" src="/demos/fluxo-transfer.en.vtt" srcLang="en" label="English walkthrough cues" />
            <p>Your browser does not support video playback.</p>
          </video>
          <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.025] p-5 text-sm leading-6 text-slate-300">
            <h3 className="text-base font-semibold text-white">Walkthrough transcript</h3>
            <ol className="list-decimal space-y-3 pl-5">
              <li>Open Fluxo in demo mode and start a Pix transfer.</li>
              <li>Enter R$12.34 for Demo Coffee Shop and open the review screen. The fee is R$0.00. The sandbox balance has not changed at this point.</li>
              <li>Confirm the simulated transfer. The app shows a completed sandbox receipt.</li>
              <li>Reload Activity. The transfer still appears once in the list.</li>
            </ol>
            <a href="/demos/fluxo-transfer.mp4" className="inline-flex min-h-11 items-center gap-2 rounded-sm font-semibold text-sky-300 hover:text-sky-200">
              Open video file <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
