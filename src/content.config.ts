import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const profile = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/profile" }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    tagline: z.string(),
    location: z.string(),
    email: z.email(),
    github: z.url(),
    resumeFile: z.string(),
    availability: z.string(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/skills" }),
  schema: z.object({
    category: z.string(),
    items: z.array(
      z.object({
        name: z.string(),
        level: z.enum(["learning", "working", "confident"]),
      })
    ),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string().optional(),
    role: z.string(),
    status: z.enum(["Shipped", "In progress", "Archived"]),
    stack: z.array(z.string()),
    thumbnail: z.string().optional(),
    liveUrl: z.url().optional(),
    sourceUrl: z.url().optional(),
    downloadUrl: z.url().optional(),
    releaseUrl: z.url().optional(),
    downloadHelper: z.string().optional(),
    resolveLatestApk: z.boolean().optional(),
    preferredApkName: z.string().optional(),
    privateRepoNote: z.string().optional(),
    privateRepoSubnote: z.string().optional(),
    allowFraming: z.boolean().optional(),
    featured: z.boolean(),
    order: z.number(),
  }),
});

const npc = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/npc" }),
  schema: z.object({
    question: z.string(),
    answer: z.string().optional(),
    order: z.number(),
    offerLabel: z.string().optional(),
    offerHref: z.string().optional(),
    followUp: z.string().optional(),
  }),
});

const innkeeper = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/innkeeper" }),
  schema: z.object({
    line: z.string().optional(),
    order: z.number(),
    question: z.string().optional(),
    answer: z.string().optional(),
    offerLabel: z.string().optional(),
    offerHref: z.string().optional(),
    followUp: z.string().optional(),
  }),
});

const links = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/links" }),
  schema: z.object({
    label: z.string(),
    plainLabel: z.string(),
    url: z.url(),
    icon: z.string(),
  }),
});

const resume = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/resume" }),
  schema: z.object({
    contact: z.object({
      phone: z.string(),
      email: z.string(),
      location: z.string(),
      portfolio: z.string(),
      portfolioUrl: z.string(),
      github: z.string(),
      githubUrl: z.string(),
    }),
    summary: z.string(),
    coreSkills: z.array(z.object({
      category: z.string(),
      items: z.string(),
    })),
    experience: z.array(z.object({
      role: z.string(),
      org: z.string(),
      period: z.string(),
      hours: z.string().optional(),
      bullets: z.array(z.string()),
    })),
    projects: z.array(z.object({
      name: z.string(),
      note: z.string().optional(),
      url: z.string(),
      urlLabel: z.string().optional(),
      label: z.string().optional(),
      // Optional second link, rendered as a labelled link beside the primary
      // one. ArcaneTyper ships to a live URL *and* has a public repository, and
      // resume guidance is explicit that both belong on a significant project:
      // a recruiter should be able to try the app and read the code without
      // hunting for either. Kept as an array so a project can grow a third
      // link (docs, case study) without another schema change.
      extraLinks: z.array(z.object({
        url: z.string(),
        label: z.string(),
        urlLabel: z.string().optional(),
      })).optional(),
      bullets: z.array(z.string()),
    })),
    education: z.array(z.object({
      credential: z.string(),
      school: z.string(),
      period: z.string(),
      honors: z.array(z.string()),
    })),
    training: z.array(z.object({
      name: z.string(),
      provider: z.string(),
      hours: z.string(),
    })),
    languages: z.array(z.object({
      name: z.string(),
      level: z.string(),
    })),
  }),
});

const archivist = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/archivist" }),
  schema: z.object({
    order: z.number(),
    type: z.enum(["intro", "branch"]).default("branch"),
    lines: z.array(z.string()).optional(),
    question: z.string().optional(),
    lead: z.string().optional(),
    inquiries: z.array(z.object({
      label: z.string(),
      response: z.string(),
      offerLabel: z.string().optional(),
      offerHref: z.string().optional(),
    })).optional(),
  }),
});

const tales = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/tales" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string(),
    readTime: z.string(),
    tags: z.array(z.string()),
    order: z.number().default(1),
    featured: z.boolean().default(false),
    author: z.string().default("Nhovem Cabahug"),
  }),
});

export const collections = {
  profile,
  skills,
  projects,
  npc,
  innkeeper,
  archivist,
  links,
  resume,
  tales,
};

