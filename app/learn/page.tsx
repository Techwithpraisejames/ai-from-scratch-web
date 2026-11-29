"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { lessons } from "@/lib/lessons";
import { loadProgress } from "@/lib/progress";
import { LessonCard } from "@/components/lesson-card";
import { ProgressMeter } from "@/components/progress-meter";
export default function Learn() {
  const [completed,setCompleted] = useState<string[]>([]);
  useEffect(()=>{setCompleted(loadProgress()); const f=()=>setCompleted(loadProgress());window.addEventListener("ai-progress-changed",f);return ()=>window.removeEventListener("ai-progress-changed",f);},[]);
  return <><section className="page-intro learn-intro"><div className="container"><span className="overline">FREE AI COURSE / CURRICULUM</span><h1>AI and machine learning<br/><em>course curriculum</em></h1><p>Follow the lessons in order if you are new to AI, or select a topic you want to study. Each lesson includes explanations, a video tutorial, and practical exercises.</p><ProgressMeter total={lessons.filter(l=>l.status==="available").length}/></div></section><section className="learn-list-section"><div className="container"><div className="section-eyebrow"><span>COURSE LESSONS</span><span> {String(lessons.filter(l=>l.status==="available").length).padStart(2,"0")} AVAILABLE · {String(lessons.filter(l=>l.status==="coming-soon").length).padStart(2,"0")} ON THE WAY</span></div><div className="lesson-grid">{lessons.map(lesson=><LessonCard lesson={lesson} key={lesson.slug} complete={completed.includes(lesson.slug)}/>)}</div><div className="learn-end"><Sparkles size={22}/><div><strong>Practice as you learn</strong><p>Use the browser experiments to reinforce the concepts before running the Python examples.</p></div><Link href="/playground">Try experiments <ArrowRight size={16}/></Link></div></div></section></>;
}
