import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getNextProject,
  getProjectBySlug,
  personalIdentity,
  projectsData,
} from "@/data/portfolio";
import { CaseStudyPageClient } from "@/components/CaseStudyPageClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: `Project Not Found — ${personalIdentity.fullName}` };
  }
  return {
    title: `${project.name} — Case Study | ${personalIdentity.fullName}`,
    description: `${project.tagline} ${project.description}`,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(slug);

  return (
    <CaseStudyPageClient
      project={project}
      nextProject={nextProject}
      totalCount={projectsData.length}
    />
  );
}
