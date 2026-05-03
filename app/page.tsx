export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Engineering Managers &amp; CTOs
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Real-Time Code Review<br />
          <span className="text-[#58a6ff]">During Live Interviews</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Instantly analyze candidate code quality, spot red flags, and score submissions against best-practice rubrics — all while the interview is happening.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start for $16/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "⚡", title: "Instant Analysis", desc: "AI reviews code as candidates type, flagging issues in real time." },
            { icon: "📊", title: "Scoring Rubrics", desc: "Objective scores across readability, efficiency, and correctness." },
            { icon: "🚩", title: "Red Flag Detection", desc: "Automatically surfaces anti-patterns, security issues, and bad practices." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-bold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Pro Plan</span>
          <div className="mt-6 mb-2">
            <span className="text-5xl font-extrabold text-white">$16</span>
            <span className="text-[#8b949e] ml-1">/month</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to run better technical interviews.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited interview sessions",
              "Monaco Editor integration",
              "AI-powered code analysis",
              "Live scoring dashboard",
              "Red flag &amp; anti-pattern alerts",
              "Session history &amp; export",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-xs mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "How does the real-time code review work?",
              a: "Candidates write code in a Monaco Editor session. Our AI analyzes each change instantly, scoring against configurable rubrics and surfacing issues like poor naming, inefficient algorithms, or security vulnerabilities — all visible to the interviewer on a live dashboard."
            },
            {
              q: "Do candidates need to install anything?",
              a: "No. The entire interview environment runs in the browser. Candidates get a shareable link and can start coding immediately — no accounts, no downloads required."
            },
            {
              q: "Can I customize the scoring rubrics?",
              a: "Yes. You can tailor rubrics per role (frontend, backend, systems) and define which best practices matter most for your team. Scores and weights are fully configurable from your dashboard."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Dev Interview Code Reviewer. All rights reserved.
      </footer>
    </main>
  );
}
