"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type Skill = {
  name: string;
  desc: string;
  why: string;
  icon: string;
};

const SKILL_PACKS: Record<string, Skill[]> = {
  sales: [
    { name: "LinkedIn Scraper", desc: "Find leads and profiles on LinkedIn", why: "Core tool for sales prospecting", icon: "\uD83D\uDD0D" },
    { name: "CRM Connector", desc: "Sync contacts and deals with Salesforce/HubSpot", why: "Keep pipeline updated automatically", icon: "\uD83D\uDCCA" },
    { name: "Email Outreach", desc: "Compose and send personalized outreach emails", why: "Convert leads to conversations", icon: "\uD83D\uDCE7" },
    { name: "Meeting Scheduler", desc: "Auto-schedule calls using Calendly", why: "Remove friction from booking", icon: "\uD83D\uDCC5" },
  ],
  support: [
    { name: "FAQ Retrieval", desc: "Search knowledge base for answers", why: "Instant accurate responses", icon: "\u2753" },
    { name: "Ticket Manager", desc: "Create/update support tickets", why: "Track every issue end-to-end", icon: "\uD83C\uDFAB" },
    { name: "Sentiment Analysis", desc: "Detect customer frustration in real time", why: "Escalate before issues explode", icon: "\uD83D\uDE24" },
    { name: "Live Chat", desc: "Intercom/Zendesk integration", why: "Meet customers where they are", icon: "\uD83D\uDCAC" },
  ],
  research: [
    { name: "Web Search", desc: "Search the web for current information", why: "Real-time research capability", icon: "\uD83C\uDF10" },
    { name: "PDF Reader", desc: "Extract text from documents", why: "Analyze reports and papers", icon: "\uD83D\uDCC4" },
    { name: "Data Summarizer", desc: "Condense large datasets into insights", why: "Save hours of reading", icon: "\uD83D\uDCC8" },
    { name: "Citation Manager", desc: "Track and format sources", why: "Credible research outputs", icon: "\uD83D\uDCDA" },
  ],
  default: [
    { name: "Web Search", desc: "Search the web for information", why: "General knowledge access", icon: "\uD83C\uDF10" },
    { name: "File Manager", desc: "Read and write files", why: "Work with documents", icon: "\uD83D\uDCC1" },
    { name: "Calendar", desc: "Schedule and manage events", why: "Time management", icon: "\uD83D\uDCC5" },
    { name: "Email", desc: "Send and receive emails", why: "Communication hub", icon: "\uD83D\uDCE7" },
  ],
};

function getSkillPack(intent: string): Skill[] {
  const lower = intent.toLowerCase();
  if (lower.includes("sales")) return SKILL_PACKS.sales;
  if (lower.includes("support")) return SKILL_PACKS.support;
  if (lower.includes("research")) return SKILL_PACKS.research;
  return SKILL_PACKS.default;
}

export default function SkillsPage() {
  const router = useRouter();
  const [skills, setSkills] = useState<Skill[]>(SKILL_PACKS.default);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem("forge_answers");
      if (raw) {
        const answers = JSON.parse(raw);
        const intent = answers.description || answers.intent || "";
        const pack = getSkillPack(intent);
        setSkills(pack);
        setSelected(new Set(pack.map((s) => s.name)));
      } else {
        setSelected(new Set(SKILL_PACKS.default.map((s) => s.name)));
      }
    } catch {
      setSelected(new Set(SKILL_PACKS.default.map((s) => s.name)));
    }
  }, []);

  const toggle = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const handleContinue = () => {
    const chosen = skills.filter((s) => selected.has(s.name));
    localStorage.setItem("forge_skills", JSON.stringify(chosen));
    router.push("/forge/tools");
  };

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/forge">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Agent Forge</h1>
            <p className="text-sm text-muted-foreground">Step 3 of 6 — Recommended Skills</p>
          </div>
        </div>

        <Progress value={50} className="mb-8" />

        <div className="flex gap-2 mb-8">
          <Badge variant="outline">1. Define</Badge>
          <Badge variant="outline">2. Answers</Badge>
          <Badge>3. Skills</Badge>
          <Badge variant="outline">4. Tools</Badge>
          <Badge variant="outline">5. Character</Badge>
          <Badge variant="outline">6. Deploy</Badge>
        </div>

        <Separator className="mb-8" />

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Recommended Skills</h2>
          <p className="text-muted-foreground">
            Based on your agent description, here are the best skills from the registry
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {skills.map((skill, i) => {
            const isSelected = selected.has(skill.name);
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
              >
                <Card
                  className={`cursor-pointer transition-all border-2 ${
                    isSelected
                      ? "border-purple-500 bg-purple-500/10"
                      : "border-zinc-800 hover:border-zinc-700"
                  }`}
                  onClick={() => toggle(skill.name)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{skill.icon}</span>
                        <h3 className="font-semibold">{skill.name}</h3>
                      </div>
                      <Button
                        variant={isSelected ? "default" : "outline"}
                        size="icon"
                        className={`h-8 w-8 shrink-0 ${
                          isSelected ? "bg-purple-600 hover:bg-purple-700" : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(skill.name);
                        }}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{skill.desc}</p>
                    <p className="text-xs text-purple-400">{skill.why}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {selected.size} skill{selected.size !== 1 ? "s" : ""} selected
          </p>
          <Button onClick={handleContinue} className="gap-2">
            Continue
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </main>
  );
}
