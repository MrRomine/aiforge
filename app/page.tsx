"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Hammer, Sparkles, Cpu, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Design",
    description: "Describe your agent and watch it come to life with generated personality, skills, and pixel-art avatar.",
  },
  {
    icon: Cpu,
    title: "Custom Capabilities",
    description: "Choose from pre-built skills or define custom tools your agent can use in the real world.",
  },
  {
    icon: Zap,
    title: "Instant Deploy",
    description: "One click to deploy your agent to the Agentcy platform, ready to collaborate with others.",
  },
];

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto"
      >
        <Badge variant="secondary" className="mb-6">
          Early Preview
        </Badge>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          <span className="text-primary">AI</span> Forge
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Design, customize, and deploy AI agents with pixel-art flair.
          Build your team of specialists in minutes.
        </p>

        <Link href="/forge">
          <Button size="lg" className="text-lg px-8 py-6 rounded-xl gap-3">
            <Hammer className="w-5 h-5" />
            Start Building Your Agent
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto w-full"
      >
        {features.map((feature) => (
          <Card key={feature.title} className="bg-card/50 border-border/50 backdrop-blur">
            <CardContent className="pt-6">
              <feature.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </main>
  );
}
