"use client";

import { useState } from "react";
import Button from "@/app/components/Button";
import Badge from "@/app/components/Badge";
import Modal from "@/app/components/Modal";
import Card from "@/app/components/Card";

const features = [
  {
    icon: "✦",
    title: "Smart Analytics",
    description: "Understand your business with clear insights and real-time analytics.",
    tag: "Popular",
  },
  {
    icon: "⚡",
    title: "Fast Workflow",
    description: "Automate everyday tasks and save valuable time for your team.",
    tag: "New",
  },
  {
    icon: "◈",
    title: "Team Collaboration",
    description: "Bring your team together and manage projects in one place.",
    tag: "Essential",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-2xl font-extrabold tracking-tight text-violet-700">
            Codebitex<span className="text-gray-900">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#home" className="text-sm text-gray-600 hover:text-violet-700">Home</a>
            <a href="#features" className="text-sm text-gray-600 hover:text-violet-700">Features</a>
            <a href="#about" className="text-sm text-gray-600 hover:text-violet-700">About</a>
          </div>

          <div className="hidden md:block">
            <Button onClick={() => setModalOpen(true)}>Get Started →</Button>
          </div>

          <button
            className="text-2xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-gray-100 bg-white px-6 py-6 md:hidden">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <Button onClick={() => {
              setMenuOpen(false);
              setModalOpen(true);
            }}>
              Get Started
            </Button>
          </div>
        )}
      </header>

      <section id="home" className="overflow-hidden bg-gradient-to-br from-violet-50 via-white to-indigo-50">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:py-32">
          <div>
            <Badge>✦ Your smarter workspace</Badge>

            <h1 className="mt-7 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Work smarter.
              <span className="block text-violet-600">Achieve more.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
              Simplify your workflow, organize your ideas and bring your best work to life with Codebitex.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Button onClick={() => setModalOpen(true)}>
                Get Started →
              </Button>

              <Button
                variant="secondary"
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
              >
                Explore Features
              </Button>
            </div>

            <p className="mt-6 text-sm text-gray-500">
              Simple tools. Smarter work. Better results.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-2xl shadow-violet-100">
              <div className="flex items-center justify-between border-b border-gray-100 pb-5">
                <div>
                  <p className="text-sm text-gray-500">Your workspace</p>
                  <h3 className="mt-1 text-xl font-bold">Overview</h3>
                </div>
                <Badge>Live Preview</Badge>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-violet-50 p-5">
                  <p className="text-sm text-gray-500">Projects</p>
                  <p className="mt-2 text-3xl font-bold text-violet-700">24</p>
                  <p className="mt-2 text-xs text-green-600">+12% this month</p>
                </div>

                <div className="rounded-2xl bg-indigo-50 p-5">
                  <p className="text-sm text-gray-500">Tasks done</p>
                  <p className="mt-2 text-3xl font-bold text-indigo-700">86%</p>
                  <p className="mt-2 text-xs text-green-600">Great progress!</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-gray-100 p-5">
                <div className="mb-4 flex justify-between">
                  <p className="font-semibold">Weekly progress</p>
                  <span className="text-sm text-violet-600">This week</span>
                </div>

                <div className="flex h-28 items-end gap-3">
                  {[45, 70, 55, 90, 65, 100, 80].map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-lg bg-violet-500"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="mt-3 flex justify-between text-xs text-gray-400">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-violet-200 blur-3xl" />
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <Badge>Our Features</Badge>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight">
            Everything you need to{" "}
            <span className="text-violet-600">work better.</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Powerful tools designed to make your everyday work simpler, faster and more organized.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              title={feature.title}
              description={feature.description}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl text-violet-700">
                  {feature.icon}
                </span>
                <Badge>{feature.tag}</Badge>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="bg-violet-50 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <Badge>Why Codebitex?</Badge>

          <h2 className="mt-5 text-4xl font-extrabold">
            Make every workday count.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
            Codebitex brings clarity, collaboration and productivity together in one simple workspace.
          </p>

          <div className="mt-8">
            <Button onClick={() => setModalOpen(true)}>
              Get Started Today →
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-gray-950 px-6 py-10 text-center text-gray-400">
        <p className="text-2xl font-extrabold text-white">Codebitex.</p>
        <p className="mt-3 text-sm">Work smarter. Achieve more.</p>
        <p className="mt-6 text-xs">© 2026 Codebitex. All rights reserved.</p>
      </footer>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      >
        <div className="mb-5">
          <Badge>Welcome</Badge>
        </div>

        <h2 className="mb-3 text-2xl font-bold text-gray-900">
          Let&apos;s get started!
        </h2>

        <p className="mb-6 text-gray-600">
          Thanks for exploring Codebitex. Your smarter workflow starts here.
        </p>

        <Button onClick={() => setModalOpen(false)}>
          Got it
        </Button>
      </Modal>
    </main>
  );
}