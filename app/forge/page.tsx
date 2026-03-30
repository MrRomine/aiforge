"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Wand2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function ForgePage() {
  return (
    <main className="min-h-screen px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Agent Forge</h1>
            <p className="text-sm text-muted-foreground">Step 1 of 4 — Define Your Agent</p>
          </div>
        </div>

        <Progress value={25} className="mb-8" />

        <div className="flex gap-2 mb-8">
          <Badge>1. Define</Badge>
          <Badge variant="outline">2. Skills</Badge>
          <Badge variant="outline">3. Appearance</Badge>
          <Badge variant="outline">4. Deploy</Badge>
        </div>

        <Separator className="mb-8" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-primary" />
                Define Your Agent
              </CardTitle>
              <CardDescription>
                Give your agent a name and describe what it should do. AI will help fill in the details.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="agent-name">
                  Agent Name
                </label>
                <Input
                  id="agent-name"
                  placeholder="e.g. Marketing Maven, Code Reviewer, Data Analyst..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="agent-description">
                  Description
                </label>
                <Textarea
                  id="agent-description"
                  placeholder="Describe what your agent should do, its personality, and any special skills..."
                  rows={5}
                />
              </div>

              <div className="flex justify-end">
                <Button className="gap-2">
                  <Wand2 className="w-4 h-4" />
                  Generate Agent Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </main>
  );
}
