export type ProjectSourceState = 
  | 'ZIP_ONLY' 
  | 'LOCAL_ONLY' 
  | 'GITHUB_ONLY' 
  | 'ZIP_LOCAL' 
  | 'LOCAL_GITHUB' 
  | 'ZIP_LOCAL_GITHUB';

export type ProjectFramework = 
  | 'Vite + React' 
  | 'Next.js' 
  | 'Astro' 
  | 'Vue / Nuxt' 
  | 'React Native / Expo' 
  | 'HTML / Tailwind';

export type BuildStatus = 'SUCCESS' | 'WARNING' | 'ERROR' | 'IDLE' | 'BUILDING';

export type RuntimeStatus = 'READY' | 'WARNING' | 'ERROR' | 'NOT RUNNING';

export interface ProjectFileStructure {
  hasPackageJson: boolean;
  hasLockfile: boolean;
  lockfileName?: string;
  hasGit: boolean;
  gitBranch?: string;
  gitRemote?: string;
  hasEnv: boolean;
  hasEnvExample: boolean;
  envLeaked: boolean;
  routesDetected: string[];
}

export interface ProjectAuditItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  category: 'SaaS' | 'E-Commerce' | 'Portfolio' | 'AI Tools' | 'Docs / CMS' | 'Template';
  sourceState: ProjectSourceState;
  zipPath?: string;
  zipSizeMb?: number;
  localPath?: string;
  framework: ProjectFramework;
  packageManager: 'npm' | 'pnpm' | 'yarn' | 'bun';
  localPort: number;
  localUrl: string;
  githubRepo: string;
  githubUrl: string;
  isPrivate: boolean;
  buildStatus: BuildStatus;
  runtimeStatus: RuntimeStatus;
  deployedUrl?: string;
  isServerRunning: boolean;
  boltSignatureFound: boolean;
  boltSignatureCleaned: boolean;
  boltLocations?: string[];
  envProtected: boolean;
  lastAudited: string;
  routes: string[];
  description: string;
  previewImage: string;
  tags: string[];
  issuesFoundCount: number;
  issuesResolvedCount: number;
  fileStructure: ProjectFileStructure;
}

export interface HubStatistics {
  totalProjects: number;
  fullySynced: number;
  zipOnly: number;
  localOnly: number;
  githubOnly: number;
  runningServers: number;
  privateReposGuaranteed: number;
  cleanBoltProjects: number;
}
