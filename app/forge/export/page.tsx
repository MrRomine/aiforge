"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Download, Copy, ExternalLink, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface ForgeAnswers {
  intent: string;
  answers: string[];
}

interface ForgeCharacter {
  name: string;
  title: string;
  backstory: string;
  class: string;
  stats: {
    speed: number;
    depth: number;
    creativity: number;
    precision: number;
    autonomy: number;
  };
  sprite: {
    hair: string;
    outfit: string;
    outfit_color: string;
  };
}

interface AgentExport {
  version: string;
  name: string;
  title: string;
  class: string;
  backstory: string;
  stats: ForgeCharacter["stats"];
  sprite: ForgeCharacter["sprite"];
  intent: string;
  systemPrompt: string;
  skills: string[];
  tools: string[];
  memorySeeds: string[];
}

function buildSystemPrompt(
  name: string,
  title: string,
  backstory: string,
  intent: string,
  answers: string[]
): string {
  return `You are ${name}, ${title}. ${backstory} Your role is to ${intent}. You communicate ${answers[2] ?? ""}. You work with ${answers[3] ?? ""}.`;
}

export default function ExportPage() {
  const router = useRouter();
  const [forgeAnswers, setForgeAnswers] = useState<ForgeAnswers | null>(null);
  const [skills, setSkills] = useState<string[]>([]);
  const [tools, setTools] = useState<string[]>([]);
  const [character, setCharacter] = useState<ForgeCharacter | null>(null);
  const [copied, setCopied] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importResult, setImportResult] = useState<"success" | "error" | null>(null);

  useEffect(() => {
    const a = localStorage.getItem("forge_answers");
    const s = localStorage.getItem("forge_skills");
    const t = localStorage.getItem("forge_tools");
    const c = localStorage.getItem("forge_character");
    if (a) setForgeAnswers(JSON.parse(a));
    if (s) setSkills(JSON.parse(s));
    if (t) setTools(JSON.parse(t));
    if (c) setCharacter(JSON.parse(c));
  }, []);

  if (!character || !forgeAnswers) {
    return (
      <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-zinc-400 text-lg">No forge data found.</p>
          <Button
            onClick={() => router.push("/forge")}
            className="bg-violet-600 hover:bg-violet-700 text-white"
          >
            Start Forging
          </Button>
        </div>
      </main>
    );
  }

  const systemPrompt = buildSystemPrompt(
    character.name,
    character.title,
    character.backstory,
    forgeAnswers.intent,
    forgeAnswers.answers
  );

  const exportData: AgentExport = {
    version: "1.0",
    name: character.name,
    title: character.title,
    class: character.class,
    backstory: character.backstory,
    stats: character.stats,
    sprite: character.sprite,
    intent: forgeAnswers.intent,
    systemPrompt,
    skills,
    tools,
    memorySeeds: [],
  };

  const exportJson = JSON.stringify(exportData, null, 2);

  function handleDownload() {
    const blob = new Blob([exportJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "agent.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async function handleImport() {
    setImporting(true);
    setImportResult(null);
    try {
      const res = await fetch("http://localhost:3007/api/v1/agents/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: exportJson,
      });
      setImportResult(res.ok ? "success" : "error");
    } catch {
      setImportResult("error");
    } finally {
      setImporting(false);
    }
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(exportJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleStartOver() {
    localStorage.removeItem("forge_answers");
    localStorage.removeItem("forge_skills");
    localStorage.removeItem("forge_tools");
    localStorage.removeItem("forge_character");
    router.push("/forge");
  }

  const statEntries = Object.entries(character.stats) as [string, number][];

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <main className="min-h-screen bg-zinc-950 pb-16">
      {/* Success header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-b from-emerald-950/60 to-zinc-950 border-b border-emerald-900/30 py-12 px-4 text-center"
      >
        <h1 className="text-4xl font-bold text-emerald-400 mb-2">
          Your Agent is Ready
        </h1>
        <p className="text-xl text-zinc-300">
          {character.name} &mdash; {character.title}
        </p>
        <Badge className="mt-3 bg-violet-600/20 text-violet-300 border-violet-500/30 text-sm">
          {character.class}
        </Badge>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="max-w-6xl mx-auto px-4 mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Left column — Character summary */}
        <motion.div variants={fadeUp}>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white text-xl">
                {character.name}
              </CardTitle>
              <p className="text-zinc-400 text-sm">{character.title}</p>
              <Badge className="w-fit bg-violet-600/20 text-violet-300 border-violet-500/30">
                {character.class}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <h3 className="text-sm font-medium text-zinc-400 mb-1">
                  Backstory
                </h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {character.backstory}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-medium text-zinc-400">Stats</h3>
                {statEntries.map(([stat, value]) => (
                  <div key={stat} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-300 capitalize">{stat}</span>
                      <span className="text-zinc-500">{value}</span>
                    </div>
                    <Progress
                      value={value}
                      className="h-2 bg-zinc-800"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right column — Package contents */}
        <motion.div variants={fadeUp} className="space-y-6">
          {/* Skills */}
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white text-lg">Skills</CardTitle>
            </CardHeader>
            <CardContent>
              {skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge
                      key={skill}
                      className="bg-violet-600/20 text-violet-300 border-violet-500/30"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-500 text-sm">No skills selected</p>
              )}
            </CardContent>
          </Card>

          {/* Tools */}
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white text-lg">Tools</CardTitle>
            </CardHeader>
            <CardContent>
              {tools.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <Badge
                      key={tool}
                      className="bg-violet-600/20 text-violet-300 border-violet-500/30"
                    >
                      {tool}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-zinc-500 text-sm">No tools selected</p>
              )}
            </CardContent>
          </Card>

          {/* System Prompt Preview */}
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white text-lg">
                System Prompt Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-400 text-sm font-mono leading-relaxed">
                {systemPrompt.length > 200
                  ? systemPrompt.slice(0, 200) + "..."
                  : systemPrompt}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Bottom actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="max-w-6xl mx-auto px-4 mt-10 flex flex-wrap gap-3 justify-center"
      >
        <Button
          onClick={handleDownload}
          className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
        >
          <Download className="w-4 h-4" />
          Download JSON
        </Button>

        <Button
          onClick={handleImport}
          disabled={importing}
          className="bg-violet-600 hover:bg-violet-700 text-white gap-2"
        >
          <ExternalLink className="w-4 h-4" />
          {importing
            ? "Importing..."
            : importResult === "success"
              ? "Imported!"
              : importResult === "error"
                ? "Import Failed"
                : "Import to Agentcy"}
        </Button>

        <Button
          onClick={handleCopy}
          variant="outline"
          className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 gap-2"
        >
          <Copy className="w-4 h-4" />
          {copied ? "Copied!" : "Copy for OpenClaw"}
        </Button>

        <Button
          onClick={handleStartOver}
          variant="ghost"
          className="text-zinc-500 hover:text-zinc-300 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Start Over
        </Button>
      </motion.div>
    </main>
  );
}
