import { useEffect, useState } from "react";
import { Github, Users } from "lucide-react";
import { motion } from "framer-motion";
import "./index.css";

const GITHUB_USERNAME = "devangdhyani";

function StatCard({ label, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-emerald-400/20 bg-slate-900/50 p-5 shadow-[0_0_30px_rgba(16,185,129,0.08)] backdrop-blur-sm"
    >
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold text-emerald-300">{value}</p>
    </motion.div>
  );
}

function ProjectCard({ name, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400/60 hover:shadow-[0_14px_40px_rgba(16,185,129,0.2)]"
    >
      <div className="flex items-center gap-3">
        <Github className="h-6 w-6 text-emerald-300 transition-colors group-hover:text-emerald-200" aria-hidden="true" />
        <h3 className="text-lg font-semibold text-emerald-400">{name}</h3>
      </div>
      <span className="mt-4 inline-flex items-center rounded-lg border border-emerald-400/50 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-200 transition group-hover:border-emerald-300 group-hover:bg-emerald-500/20">
        View on GitHub
      </span>
    </motion.a>
  );
}

export default function App() {
  const [stats, setStats] = useState({
    name: GITHUB_USERNAME,
    bio: "",
    followers: "--",
    projects: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadStats() {
      try {
        setIsLoading(true);
        console.log('Fetching data for devangdhyani...');
        const response = await fetch(`http://localhost:4000/api/github-stats?username=${GITHUB_USERNAME}`);

        if (!response.ok) {
          throw new Error("Could not fetch GitHub stats");
        }

        const data = await response.json();
        if (isMounted) {
          setStats({
            name: data.name || GITHUB_USERNAME,
            bio: data.bio || "",
            followers: data.followers,
            projects: Array.isArray(data.projects) ? data.projects : [],
          });
          setError("");
        }
      } catch (err) {
        console.error("GitHub stats fetch failed:", err);
        if (isMounted) {
          setStats({
            name: "Devang Dhyani",
            bio: "AI Student at Manav Rachna",
            followers: 0,
            projects: [],
          });
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadStats();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className="bg-slate-950 min-h-screen text-white p-8">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-3xl border border-emerald-500/20 bg-slate-950/60 p-8 shadow-[0_15px_60px_rgba(2,6,23,0.75)] backdrop-blur-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/80">Personal Dev Dashboard</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-emerald-400 md:text-6xl">{isLoading ? "Loading..." : stats.name}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 md:text-base">{isLoading ? "Fetching profile bio..." : stats.bio || "GitHub profile bio not available."}</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
            @devangdhyani
          </div>
        </header>

        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold md:text-2xl">Projects</h2>
            <p className="text-sm text-slate-400">Pinned work in progress</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.projects.map((project) => (
              <ProjectCard key={project.name} name={project.name} link={project.link} />
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-700 bg-slate-950/60 p-6">
          <h2 className="text-xl font-semibold md:text-2xl">Live GitHub Stats</h2>

          {error && (
            <p className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-300">
              {error}
            </p>
          )}

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StatCard
              label="Followers"
              value={isLoading ? "Loading..." : stats.followers}
            />
            <StatCard
              label="GitHub Profile"
              value={isLoading ? "Loading..." : <span className="inline-flex items-center gap-2 text-xl"><Users className="h-5 w-5" />Active</span>}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
