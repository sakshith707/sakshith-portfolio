export default function PortfolioWebsite() {
  const skills = [
    { name: 'React', level: 85 },
    { name: 'JavaScript', level: 80 },
    { name: 'UI/UX Design', level: 88 },
    { name: 'Business Strategy', level: 75 },
  ];

  const stats = [
    { label: 'Projects', value: '12+' },
    { label: 'Skills', value: '15+' },
    { label: 'Ideas Built', value: '8+' },
    { label: 'Learning Growth', value: '95%' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-between px-10 lg:px-24 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        <div className="max-w-2xl">
          <p className="text-blue-400 text-lg mb-3">Professional Portfolio</p>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Hi, I’m <span className="text-blue-400">Sakshith K</span>
          </h1>
          <p className="mt-6 text-xl text-slate-300 leading-8">
            Student • Future Entrepreneur • Web Developer • Creative Problem Solver
          </p>
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 rounded-2xl bg-blue-500 hover:bg-blue-600 shadow-lg">
              View My Work
            </button>
            <button className="px-6 py-3 rounded-2xl border border-slate-600 hover:border-blue-400">
              Contact Me
            </button>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center w-80 h-80 rounded-full bg-gradient-to-br from-blue-500 to-slate-800 shadow-2xl text-8xl font-bold">
          SK
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-10 lg:px-24 py-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-800">
            <h3 className="text-3xl font-bold text-blue-400">{stat.value}</h3>
            <p className="text-slate-400 mt-2">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* About Section */}
      <section className="px-10 lg:px-24 py-16">
        <h2 className="text-4xl font-bold mb-6">About Me</h2>
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-slate-300 leading-8 shadow-xl">
          I am a passionate student focused on building world-class digital experiences,
          learning modern web development, and exploring entrepreneurship. My goal is to
          create impactful products and professional solutions that stand out globally.
        </div>
      </section>

      {/* Skills Section */}
      <section className="px-10 lg:px-24 py-16">
        <h2 className="text-4xl font-bold mb-8">Skills Dashboard</h2>
        <div className="grid gap-6">
          {skills.map((skill, i) => (
            <div key={i} className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
              <div className="flex justify-between mb-2">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-3">
                <div
                  className="bg-blue-500 h-3 rounded-full"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="px-10 lg:px-24 py-16">
        <h2 className="text-4xl font-bold mb-8">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((p) => (
            <div key={p} className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl hover:scale-105 transition">
              <div className="h-40 rounded-2xl bg-slate-800 mb-4" />
              <h3 className="text-xl font-semibold">Project {p}</h3>
              <p className="text-slate-400 mt-2">Professional project showcase with live demo and GitHub integration.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-10 lg:px-24 py-10 border-t border-slate-800 text-slate-400">
        © 2026 Sakshith K • Designed with a world-class portfolio style
      </footer>
    </div>
  );
}
