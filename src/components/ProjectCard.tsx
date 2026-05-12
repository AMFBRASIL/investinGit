import { Link } from "react-router-dom";
import { Project, formatCurrency, formatPercent } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Clock, Users, ArrowRight, Shield, AlertTriangle, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  delay?: number;
}

const riskColors = {
  baixo: "bg-success/20 text-success border-success/30",
  médio: "bg-warning/20 text-warning border-warning/30",
  alto: "bg-destructive/20 text-destructive border-destructive/30",
};

const riskIcons = {
  baixo: Shield,
  médio: AlertTriangle,
  alto: Zap,
};

const statusColors = {
  captação: "bg-secondary/20 text-secondary border-secondary/30",
  andamento: "bg-chart-blue/20 text-chart-blue border-chart-blue/30",
  concluído: "bg-success/20 text-success border-success/30",
};

const statusLabels = {
  captação: "Captação Aberta",
  andamento: "Em Andamento",
  concluído: "Concluído",
};

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const RiskIcon = riskIcons[project.riskLevel];

  return (
    <div 
      className="card-premium rounded-xl overflow-hidden group opacity-0 animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <Badge variant="outline" className="mb-2 text-xs font-medium border-muted-foreground/30">
              {project.category}
            </Badge>
            <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-secondary transition-colors">
              {project.name}
            </h3>
          </div>
          <Badge className={cn("text-xs", statusColors[project.status])}>
            {statusLabels[project.status]}
          </Badge>
        </div>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
          {project.description}
        </p>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Captado</span>
            <span className="font-semibold text-secondary">{formatPercent(project.percentRaised)}</span>
          </div>
          <Progress value={project.percentRaised} className="h-2 bg-muted" />
          <div className="flex justify-between text-xs mt-2 text-muted-foreground">
            <span>{formatCurrency(project.raisedValue)}</span>
            <span>{formatCurrency(project.totalValue)}</span>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <TrendingUp className="w-4 h-4 text-secondary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">ROI</p>
            <p className="font-semibold text-foreground">{formatPercent(project.estimatedReturn)}</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <Clock className="w-4 h-4 text-secondary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Payback</p>
            <p className="font-semibold text-foreground">{project.paybackMonths}m</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <RiskIcon className="w-4 h-4 text-secondary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Risco</p>
            <p className={cn("font-semibold capitalize", 
              project.riskLevel === "baixo" && "text-success",
              project.riskLevel === "médio" && "text-warning",
              project.riskLevel === "alto" && "text-destructive"
            )}>
              {project.riskLevel}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{project.investors} investidores</span>
          </div>
          <Link to={`/project/${project.slug}`}>
            <Button variant="ghost" size="sm" className="gap-2 text-secondary hover:text-secondary hover:bg-secondary/10">
              Ver detalhes
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
