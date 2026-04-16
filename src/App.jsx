import { motion } from "framer-motion";


const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-2xl">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="text-xl font-semibold tracking-tight">
              Manage all your content with us
            </div>

            <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
              <a href="#features" className="hover:text-white transition">
                Features
              </a>
              <a href="#pricing" className="hover:text-white transition">
                Pricing
              </a>
               <a href="/login" className="cursor-pointer hover:text-white transition font-medium">Login</a>
              <button className="rounded-2xl bg-white px-4 py-2 text-slate-950 font-medium shadow-lg hover:scale-105 transition">
                Get Started
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <p className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-white/70">
                One API for every platform
              </p>

              <h1 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight">
                Publish content everywhere with
                <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  one simple API
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-white/70 leading-8">
                Upload videos, reels, shorts, and images to Instagram,
                TikTok, YouTube, and more with enterprise-grade reliability.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="rounded-2xl bg-white px-6 py-3 text-slate-950 font-medium shadow-2xl hover:scale-105 transition duration-300">
                  Start Free
                </button>

                <button className="rounded-2xl border border-white/10 px-6 py-3 text-white hover:bg-white/5 transition">
                  View Docs
                </button>
              </div>
            </motion.div>

            {/* Code Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-2xl">
                <div className="mb-4 flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <pre className="overflow-x-auto text-sm text-cyan-300 leading-7">
{`curl -X POST https://api.upload-post.com/v1/publish \\
-H "Authorization: Bearer API_KEY" \\
-F "platform=instagram" \\
-F "video=@reel.mp4"`}
                </pre>
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -right-6 -top-6 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-xl"
              >
                <p className="text-sm text-white/70">99.99% uptime</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platform Logos */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center text-white/40 text-sm">
          {["Instagram", "TikTok", "YouTube", "LinkedIn", "X"].map(
            (logo) => (
              <div
                key={logo}
                className="rounded-2xl border border-white/10 bg-white/[0.03] py-4 backdrop-blur-xl"
              >
                {logo}
              </div>
            )
          )}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
      >
        <div className="grid md:grid-cols-3 gap-6">
          {[
            ["Fast API", "Sub-second response time"],
            ["Auto Scheduling", "Queue content automatically"],
            ["Analytics", "Track engagement metrics"],
          ].map(([title, desc], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-xl backdrop-blur-xl hover:-translate-y-1 transition duration-300"
            >
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-white/60 leading-7">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="mx-auto max-w-5xl px-6 py-24 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 backdrop-blur-2xl shadow-2xl"
        >
          <h2 className="text-3xl font-semibold">Simple pricing</h2>

          <p className="mt-3 text-white/60">
            Start free, scale as you grow.
          </p>

          <div className="mt-8 flex items-end gap-2">
            <span className="text-5xl font-bold">$29</span>
            <span className="text-white/50 mb-1">/month</span>
          </div>

          <button className="mt-8 rounded-2xl bg-white px-6 py-3 text-slate-950 font-medium hover:scale-105 transition">
            Start Free Trial
          </button>
        </motion.div>
      </section>
    </div>
  );
}