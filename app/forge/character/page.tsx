"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { RefreshCw, Download } from "lucide-react";

const CLASS_EMOJI: Record<string, string> = {
  Analyst: "\ud83d\udd2c",
  Creator: "\ud83c\udfa8",
  Operator: "\u2699\ufe0f",
  Researcher: "\ud83d\udcda",
  Builder: "\ud83d\udd28",
  Advisor: "\ud83d\udca1",
};

const CLASS_COLOR: Record<string, string> = {
  Analyst: "bg-blue-600",
  Creator: "bg-pink-600",
  Operator: "bg-amber-600",
  Researcher: "bg-emerald-600",
  Builder: "bg-orange-600",
  Advisor: "bg-violet-600",
};

interface CharacterProfile {
  name: string;
  title: string;
  backstory: string;
  class: string;
  stats: { speed: number; depth: number; creativity: number; precision: number; autonomy: number };
  sprite: { hair: string; outfit: string; outfit_color: string };
}

const STAT_LABELS = ["speed", "depth", "creativity", "precision", "autonomy"] as const;

export default function CharacterPage() {
  const router = useRouter();
  const [character, setCharacter] = useState<CharacterProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const raw = localStorage.getItem("forge_answers");
      const forgeData = raw ? JSON.parse(raw) : {};
      const skills = JSON.parse(localStorage.getItem("forge_skills") || "[]");
      const tools = JSON.parse(localStorage.getItem("forge_tools") || "[]");

      const res = await fetch("/api/forge/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent: forgeData.intent || "",
          answers: forgeData.answers || [],
          skills,
          tools,
        }),
      });

      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setCharacter(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    generate();
  }, []);

  function handleExport() {
    if (!character) return;
    localStorage.setItem("forge_character", JSON.stringify(character));
    router.push("/forge/export");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center space-y-6"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 mx-auto border-4 border-violet-600 border-t-transparent rounded-full"
          />
          <p className="text-2xl font-semibold text-white">Forging your agent...</p>
          <p className="text-zinc-400">Crafting personality, stats, and backstory</p>
        </motion.div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-xl text-red-400">{error}</p>
          <Button onClick={generate} className="bg-violet-600 hover:bg-violet-700 text-white gap-2">
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>
        </div>
      </main>
    );
  }

  if (!character) return null;

  const emoji = CLASS_EMOJI[character.class] || "\u2728";
  const badgeColor = CLASS_COLOR[character.class] || "bg-zinc-600";

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-10"
      >
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex flex-col items-center md:items-start space-y-4"
        >
          <div
            className="w-32 h-32 rounded-full flex items-center justify-center text-5xl"
            style={{ backgroundColor: character.sprite.outfit_color + "33", border: `3px solid ${character.sprite.outfit_color}` }}
          >
            {emoji}
          </div>
          <h1 className="text-3xl font-bold text-white">{character.name}</h1>
          <p className="text-lg text-zinc-400">{character.title}</p>
          <span className={`${badgeColor} text-white text-sm font-medium px-3 py-1 rounded-full`}>
            {character.class}
          </span>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="space-y-6"
        >
          <p className="text-zinc-300 italic leading-relaxed">{character.backstory}</p>

          <div className="space-y-3">
            {STAT_LABELS.map((stat, i) => (
              <motion.div
                key={stat}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="space-y-1"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400 capitalize">{stat}</span>
                  <span className="text-white font-medium">{character.stats[stat]}/10</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(character.stats[stat] / 10) * 100}%` }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                    className="h-full bg-violet-600 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="md:col-span-2 flex justify-center gap-4 pt-4"
        >
          <Button
            variant="outline"
            onClick={generate}
            className="border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Regenerate
          </Button>
          <Button
            onClick={handleExport}
            className="bg-violet-600 hover:bg-violet-700 text-white gap-2 px-8"
          >
            <Download className="w-4 h-4" />
            Export Agent
          </Button>
        </motion.div>
      </motion.div>
    </main>
  );
}
