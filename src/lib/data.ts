import yaml from 'js-yaml';
import pipelineRaw from '../data/pipeline.yaml?raw';
import toolsRaw from '../data/tools.yaml?raw';
import publicationsRaw from '../data/publications.yaml?raw';
import peopleRaw from '../data/people.yaml?raw';
import newsRaw from '../data/news.yaml?raw';

export type StageId =
  | 'discover'
  | 'generalize'
  | 'applicability'
  | 'implement'
  | 'observe'
  | 'verify'
  | 'test-reduce';

export interface PipelineStage {
  id: StageId;
  label: string;
  tagline: string;
  summary: string;
  paperId?: string;
  toolId?: string;
}

export interface PipelineData {
  stages: PipelineStage[];
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'interactive' | 'artifact';
  stage: StageId;
  earlyPreview?: boolean;
  previewNote?: string;
  tagline: string;
  description: string;
  demoUrl?: string;
  repoUrl: string;
  paperUrl?: string;
  featured: boolean;
}

export interface PublicationAuthor {
  name: string;
  coFirst?: boolean;
  member?: boolean;
}

export type PublicationTrack = 'optimization' | 'reduction' | 'testing';

export type PublicationSubtrack =
  | 'discovery'
  | 'generalization'
  | 'applicability'
  | 'implementation'
  | 'verification'
  | 'syntax-guided'
  | 'delta-debugging'
  | 'transformation'
  | 'llm-reduction'
  | 'fuzzing-mutation'
  | 'llm-testing'
  | 'bugs-analysis';

export interface PublicationItem {
  id: string;
  title: string;
  authors: PublicationAuthor[];
  year: number;
  kind: 'peer-reviewed' | 'preprint';
  track: PublicationTrack;
  subtrack: PublicationSubtrack;
  venueShort: string;
  venueFull: string;
  award?: string;
  stage?: StageId;
  featured?: boolean;
  summary?: string;
  links: {
    doi?: string;
    arxiv?: string;
    pdf?: string;
    code?: string;
    demo?: string;
  };
  bibtex: string;
}

export interface PersonItem {
  id: string;
  name: string;
  role: string;
  since?: string;
  title: string;
  group: 'faculty' | 'member';
  github: string;
  avatar?: string;
  website?: string;
  email?: string;
}

export interface NewsItem {
  date: string;
  displayDate: string;
  text: string;
  href?: string;
}

function parseYaml<T>(raw: string): T {
  return yaml.load(raw) as T;
}

export function getPipeline(): PipelineData {
  return parseYaml<PipelineData>(pipelineRaw);
}

export function getTools(): ToolItem[] {
  return parseYaml<ToolItem[]>(toolsRaw);
}

export function getPublications(): PublicationItem[] {
  return parseYaml<PublicationItem[]>(publicationsRaw);
}

export function getPeople(): PersonItem[] {
  return parseYaml<PersonItem[]>(peopleRaw);
}

export function getNews(): NewsItem[] {
  return parseYaml<NewsItem[]>(newsRaw);
}

export function getAvatarUrl(person: PersonItem): string {
  if (person.avatar) return person.avatar;
  return `https://github.com/${person.github}.png?size=240`;
}
