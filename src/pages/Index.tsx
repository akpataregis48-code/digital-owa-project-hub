import { INITIAL_PROJECTS, getHubStatistics } from "@/data/mockProjects";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Play, Route, ShieldCheck, Box, GitBranch, Server, Zap, TriangleAlert, CheckCircle2, MinusCircle } from "lucide-react";
import type { RuntimeStatus } from "@/types/projectHub";

const STATUS_STYLE: Record<RuntimeStatus, string> = {
  "READY": "border-emerald-500/30 bg-emerald-50 text-emerald-700",
  "WARNING": "border-amber-500/30 bg-amber-50 text-amber-700",
  "ERROR": "border-red-500/30 bg-red-50 text-red-700",
  "NOT RUNNING": "border-slate-300 bg-slate-50 text-slate-500",
};

const STATUS_ICON: Record<RuntimeStatus, React.ReactNode> = {
  "READY": <CheckCircle2 className="h-3.5 w-3.5" />,
  "WARNING": <TriangleAlert className="h-3.5 w-3.5" />,
  "ERROR": <TriangleAlert className="h-3.5 w-3.5" />,
  "NOT RUNNING": <MinusCircle className="h-3.5 w-3.5" />,
};

const BUILD_STYLE: Record<string, string> = {
  "SUCCESS": "border-emerald-500/30 bg-emerald-50 text-emerald-700",
  "WARNING": "border-amber-500/30 bg-amber-50 text-amber-700",
  "ERROR": "border-red-500/30 bg-red-50 text-red-700",
  "IDLE": "border-slate-300 bg-slate-50 text-slate-500",
  "BUILDING": "border-sky-500/30 bg-sky-50 text-sky-700",
};

const Index = () => {
  const projects = INITIAL_PROJECTS;
  const stats = getHubStatistics(projects);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-sky-500 flex items-center justify-center text-white shadow">
              <Box className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Digital OWA Project Hub</h1>
              <p className="text-sm text-slate-500">Galerie des projets web — audit du 18 août 2026</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-3 text-xs">
            <Badge variant="secondary"><Server className="h-3 w-3" /> {stats.totalProjects} projets</Badge>
            <Badge variant="secondary"><Zap className="h-3 w-3" /> {stats.runningServers} en cours d'exécution</Badge>
            <Badge className={STATUS_STYLE["READY"]}>{stats.ready} READY</Badge>
            <Badge className={STATUS_STYLE["WARNING"]}>{stats.warning} WARNING</Badge>
            <Badge className={STATUS_STYLE["NOT RUNNING"]}>{stats.notRunning} NOT RUNNING</Badge>
            <Badge variant="secondary"><ShieldCheck className="h-3 w-3" /> {stats.privateRepos} dépôts privés</Badge>
            <Badge variant="secondary"><CheckCircle2 className="h-3 w-3" /> {stats.cleanBolt} sans signature Bolt</Badge>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-5 text-xs text-slate-500">
          <Badge variant="outline">LOCAL PREVIEW</Badge>
          <span>— aucun site n'est hébergé publiquement ; chaque carte pointe vers le serveur local.</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => {
            const running = p.isServerRunning && p.localUrl;
            const status = p.runtimeStatus;
            return (
              <Card key={p.id} className="flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{p.name}</CardTitle>
                    <Badge className={STATUS_STYLE[status]}>
                      {STATUS_ICON[status]} {status}
                    </Badge>
                  </div>
                  <p className="text-xs font-medium text-slate-500">{p.tagline}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <Badge variant="secondary">{p.framework}</Badge>
                    <Badge variant="outline">{p.category}</Badge>
                    <Badge className={BUILD_STYLE[p.buildStatus]}>build {p.buildStatus}</Badge>
                    <Badge variant="outline">{p.deployedUrl ? "DEPLOYED" : "LOCAL PREVIEW"}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 space-y-3 text-sm">
                  <p className="text-slate-600">{p.description}</p>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-500">
                    {p.localPort > 0 && (
                      <span className="flex items-center gap-1.5"><Server className="h-3 w-3" /> port {p.localPort}</span>
                    )}
                    <span className="flex items-center gap-1.5"><GitBranch className="h-3 w-3" /> {p.githubUrl ? (p.isPrivate ? "privé" : "public") : "local"}</span>
                    <span className="flex items-center gap-1.5"><ShieldCheck className="h-3 w-3" /> env {p.envProtected ? "protégé" : "non protégé"}</span>
                    <span className="flex items-center gap-1.5"><Box className="h-3 w-3" /> {p.sourceState.replace(/_/g, " · ")}</span>
                    {p.boltSignatureCleaned && (
                      <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3 w-3" /> Bolt nettoyé</span>
                    )}
                    {p.issuesFoundCount > 0 && (
                      <span className="flex items-center gap-1.5"><TriangleAlert className="h-3 w-3" /> {p.issuesResolvedCount}/{p.issuesFoundCount} bugs corrigés</span>
                    )}
                  </div>

                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                      <Route className="h-3 w-3" /> Routes principales
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.routes.slice(0, 14).map((r) =>
                        running ? (
                          <a
                            key={r}
                            href={p.localUrl + r.replace(":slug", "demo").replace(":productSlug", "test").replace(":productId", "p1").replace("[id]", "p1").replace("[slug]", "demo").replace("[productSlug]", "test")}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2 py-0.5 rounded-md bg-slate-100 hover:bg-violet-100 hover:text-violet-700 text-[11px] font-mono text-slate-600 transition-colors"
                          >
                            {r}
                          </a>
                        ) : (
                          <span key={r} className="px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-mono text-slate-400 cursor-default">
                            {r}
                          </span>
                        )
                      )}
                      {p.routes.length > 14 && (
                        <span className="px-2 py-0.5 text-[11px] text-slate-400">+{p.routes.length - 14}</span>
                      )}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2 border-t pt-4">
                  {running ? (
                    <Button asChild size="sm">
                      <a href={p.localUrl} target="_blank" rel="noreferrer">
                        <Play className="h-4 w-4" /> LOCAL PREVIEW
                      </a>
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" disabled title="Serveur local non lancé">
                      <Play className="h-4 w-4" /> LOCAL PREVIEW
                    </Button>
                  )}
                  {p.githubUrl ? (
                    <Button asChild size="sm" variant="secondary">
                      <a href={p.githubUrl} target="_blank" rel="noreferrer">
                        <Github className="h-4 w-4" /> GITHUB
                      </a>
                    </Button>
                  ) : (
                    <Button size="sm" variant="ghost" disabled title="Pas encore de dépôt GitHub">
                      <Github className="h-4 w-4" /> GITHUB
                    </Button>
                  )}
                  {p.deployedUrl && (
                    <Button asChild size="sm" variant="secondary">
                      <a href={p.deployedUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-4 w-4" /> OPEN PUBLIC SITE
                      </a>
                    </Button>
                  )}
                  {running && (
                    <Button asChild size="sm" variant="ghost">
                      <a href={p.localUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-4 w-4" /> {p.localUrl}
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </main>

      <footer className="border-t bg-white py-6 text-center text-xs text-slate-400">
        <p>Audit du 18 août 2026 — tous les sites sont en prévisualisation locale (aucun déploiement public).</p>
      </footer>
      <MadeWithDyad />
    </div>
  );
};

export default Index;