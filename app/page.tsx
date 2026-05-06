export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] flex flex-col items-center px-4 py-16">
      {/* Hero */}
      <section className="max-w-2xl w-full text-center mb-20">
        <span className="inline-block bg-[#161b22] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">For YouTube Creators</span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
          Analyze Which Video Hooks<br />
          <span className="text-[#58a6ff]">Drive Retention</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8">
          Track the first 3 seconds of your YouTube Shorts. Discover which opening lines keep viewers watching — and which ones lose them instantly.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Start Analyzing — $9/mo
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime. Works with any channel 1K+ subscribers.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm w-full mb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Creator Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to optimize your hooks</p>
          <div className="text-5xl font-extrabold text-[#58a6ff] mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-8">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Hook transcription for all your Shorts",
              "Retention correlation scoring",
              "Top-performing hook patterns",
              "Weekly performance digest",
              "Unlimited video analysis"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl w-full mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the hook analysis work?",
              a: "We use the YouTube Data API to pull your Shorts' retention data, then transcribe the first 3 seconds of each video. Our engine correlates hook patterns with retention rates so you see exactly what works."
            },
            {
              q: "Do I need a large channel to benefit?",
              a: "You need at least 1,000 subscribers to access YouTube's retention analytics via the API. Once you hit that threshold, even a small dataset of 10–20 Shorts is enough to surface meaningful patterns."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel with one click from your billing portal — no questions asked, no fees. Your access continues until the end of the billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-[#8b949e] text-xs text-center">
        &copy; {new Date().getFullYear()} YouTube Shorts Hook Analyzer. All rights reserved.
      </footer>
    </main>
  );
}