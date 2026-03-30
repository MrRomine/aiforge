"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type Tool = {
  name: string;
  icon: string;
  desc: string;
};

const TOOLS: Tool[] = [
  { name: "Slack", icon: "\uD83D\uDCAC", desc: "Team messaging" },
  { name: "Gmail", icon: "\uD83D\uDCE7", desc: "Email" },
  { name: "Notion", icon: "\uD83D\uDCDD", desc: "Docs & notes" },
  { name: "GitHub", icon: "\uD83D\uDC19", desc: "Code repos" },
  { name: "Airtable", icon: "\uD83D\uDCCA", desc: "Spreadsheet database" },
  { name: "Zapier", icon: "\u26A1", desc: "Automation" },
  { name: "Stripe", icon: "\uD83D\uDCB3", desc: "Payments" },
  { name: "Twilio", icon: "\uD83D\uDCF1", desc: "SMS & voice" },
];

export default function ToolsPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const handleContinue = () => {
    const chosen = TOOLS.filter((t) => selected.has(t.name));
    localStorage.setItem("forge_tools", JSON.stringify(chosen));
    router.push("/forge/character");
  };

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/forge/skills">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Agent Forge</h1>
            <p className="text-sm text-muted-foreground">Step 4 of 6 — Tools & Integrations</p>
          </div>
        </div>

        <Progress value={67} className="mb-8" />

        <div className="flex gap-2 mb-8">
          <Badge variant="outline">1. Define</Badge>
          <Badge variant="outline">2. Answers</Badge>
          <Badge variant="outline">3. Skills</Badge>
          <Badge>4. Tools</Badge>
          <Badge variant="outline">5. Character</Badge>
          <Badge variant="outline">6. Deploy</Badge>
        </div>

        <Separator className="mb-8" />

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Tools & Integrations</h2>
          <p className="text-muted-foreground">
            Select the integrations your agent will connect to
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {TOOLS.map((tool, i) => {
            const isSelected = selected.has(tool.name);
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <Card
                  className={`cursor-pointer transition-all border-2 ${
                    isSelected
                      ? "border-purple-500 bg-purple-500/10"
                      : "border-zinc-800 hover:border-zinc-700"
                  }`}
                  onClick={() => toggle(tool.name)}
                >
                  <CardContent className="p-5 text-center">
                    <div className="flex justify-end mb-2">
                      <Button
                        variant={isSelected ? "default" : "outline"}
                        size="icon"
                        className={`h-6 w-6 ${
                          isSelected ? "bg-purple-600 hover:bg-purple-700" : ""
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(tool.name);
                        }}
                      >
                        {isSelected ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      </Button>
                    </div>
                    <span className="text-3xl block mb-2">{tool.icon}</span>
                    <h3 className="font-semibold mb-1">{tool.name}</h3>
                    <p className="text-xs text-muted-foreground">{tool.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {selected.size} tool{selected.size !== 1 ? "s" : ""} selected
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
