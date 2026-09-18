"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPanel() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  // Check auth cookie on load
  useEffect(() => {
    const cookie = document.cookie.replace(/(?:(?:^|.*;\s*)auth\s*=\s*([^;])*)|.*/, "$1");
    if (cookie) {
      try {
        const email = atob(cookie);
        // Simple redirect if logged in
        setEmail(email);
        // Fetch projects for logged-in user
        fetch("/api/projects", {
          credentials: "include",
        })
          .then((res) => res.json())
          .then((data) => setProjects(data))
          .catch(() => {});
      } catch {}
    }
  }, []);

  // Handle login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError("");

    try {
      const response = await fetch("/api/auth/signin?email=" + email + "&password=" + password, {
        credentials: "include",
      });
      const data = await response.json();

      if (response.ok) {
        // Reload to maintain auth state
        window.location.reload();
      } else {
        setLoginError(data.error || "Login failed");
        setIsLoading(false);
      }
    } catch (error) {
      setLoginError("Network error");
      setIsLoading(false);
    }
  };

  // Handle project addition
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectTitle || !projectDescription) return;

    const newProject = {
      id: Date.now(),
      title: projectTitle,
      description: projectDescription,
      category: "Web Development",
      year: "2024",
      image_url: "/projects/placeholder.svg",
      featured: false,
    };

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProject),
        credentials: "include",
      });
      const data = await response.json();

      if (response.ok) {
        setProjects((prev) => [...prev, data]);
        setShowProjects(false);
        setProjectTitle("");
        setProjectDescription("");
      } else {
        alert("Failed to add project: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      alert("Network error while adding project");
    }
  };

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--text-primary)] p-8 md:p-12">
      {/* Auth Section (if not logged in) */}
      {!email && !loginError && !showProjects ? (
        <div className="max-w-md mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-[#00F5D4] mb-4">Admin Login</h2>
          {loginError && (
            <p className="text-red-500 text-sm">{loginError}</p>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 border border-white/10 rounded-[2px] bg-[color:var(--panel)] text-[color:var(--text-primary)] focus:outline-none focus:border-[#00F5D4]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2 border border-white/10 rounded-[2px] bg-[color:var(--panel)] text-[color:var(--text-primary)] focus:outline-none focus:border-[#00F5D4]"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-3 text-[color:var(--background)] bg-[#00F5D4] rounded-[2px] font-medium transition-colors hover:opacity-90"
            >
              Sign In
            </button>
          </form>
        </div>
      ) : null}

      {/* Projects Management (if logged in) */}
      {email && showProjects ? (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-[#00F5D4] mb-6">Manage Projects</h2>

          <div className="bg-[color:var(--panel)] rounded-[2px] p-6">
            <form onSubmit={handleAddProject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Project Title</label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-white/10 rounded-[2px] bg-[color:var(--panel)] text-[color:var(--text-primary)] focus:outline-none focus:border-[#00F5D4]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Project Description</label>
                <textarea
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  rows={3}
                  required
                  className="w-full px-4 py-2 border border-white/10 rounded-[2px] bg-[color:var(--panel)] text-[color:var(--text-primary)] focus:outline-none focus:border-[#00F5D4]"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 text-[color:var(--background)] bg-[#00F5D4] rounded-[2px] font-medium transition-colors hover:opacity-90"
              >
                Add Project
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-[color:var(--panel)] rounded-[2px] p-6 border border-white/10 hover:border-[#00F5D4]/30 transition-colors"
              >
                <h3 className="text-xl font-bold text-[#F5F5F5] mb-2">{project.title}</h3>
                <p className="text-sm text-[#8A8A8A] mb-2">{project.description.substring(0, 100)}...</p>
                <div className="text-xs text-[#6B7280] mt-2">
                  {project.category} • {project.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Show login form if email is set but not in projects view */}
      {email && !showProjects && loginError && (
        <p className="text-red-500 text-sm mb-4">{loginError}</p>
      )}

      {/* Login toggle link */}
      {email ? null : (
        <p className="text-sm text-[#6B7280] mt-8">
          Don't have an account? <a href="#" className="text-[#00F5D4] hover:underline" onClick={() => setEmail("")}>
            Create Admin Account
          </a>
        </p>
      )}
    </div>
  );
}

// Form state
let projectTitle = "";
let projectDescription = "";