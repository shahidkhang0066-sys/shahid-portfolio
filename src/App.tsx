
function App() {
  const projects = [
    {
      title: "Todo List App",
      description:
        "A clean, responsive to-do list web app built with HTML, CSS, and JavaScript (Vite). Tasks are saved directly in the browser using localStorage — no login required.",
      liveUrl: "https://todo-list-app-vwwp.netlify.app",
      githubUrl: "https://github.com/shahidkhang0066-sys/todo-list-app",
      tags: ["HTML", "CSS", "JavaScript", "Vite", "localStorage"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-bold tracking-tight">Shahid Khan</h1>
          <p className="mt-2 text-lg text-gray-600">
            Frontend Developer & Freelancer
          </p>
          <p className="mt-4 text-gray-700 max-w-2xl">
            I build clean, responsive web applications using modern web
            technologies. Here are my recent projects.
          </p>
          <div className="mt-6 flex gap-4">
            <a
              href="https://github.com/shahidkhang0066-sys"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Projects</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-xl shadow-sm border p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                >
                  Live Demo
                </a>
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                >
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t bg-white mt-12">
        <div className="max-w-5xl mx-auto px-6 py-6 text-sm text-gray-500 text-center">
          © {new Date().getFullYear()} Shahid Khan. Built with React & Tailwind
          CSS.
        </div>
      </footer>
    </div>
  );
}

export default App;
