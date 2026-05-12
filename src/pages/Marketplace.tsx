import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, ProjectCategory, RiskLevel, ProjectStatus } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

const categories: ProjectCategory[] = ["Tecnologia", "IA", "SaaS", "Fintech", "Real Estate Tech", "CleanTech"];
const riskLevels: RiskLevel[] = ["baixo", "médio", "alto"];
const statuses: { value: ProjectStatus; label: string }[] = [
  { value: "captação", label: "Captação Aberta" },
  { value: "andamento", label: "Em Andamento" },
  { value: "concluído", label: "Concluído" },
];

export default function Marketplace() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<RiskLevel | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !selectedCategory || project.category === selectedCategory;
    const matchesRisk = !selectedRisk || project.riskLevel === selectedRisk;
    const matchesStatus = !selectedStatus || project.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesRisk && matchesStatus;
  });

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory(null);
    setSelectedRisk(null);
    setSelectedStatus(null);
  };

  const hasActiveFilters = search || selectedCategory || selectedRisk || selectedStatus;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 lg:pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Marketplace de <span className="text-gradient-gold">Projetos</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore oportunidades de investimento em startups de tecnologia selecionadas com rigor.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Buscar projetos..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-12 h-12 bg-card border-border"
                />
              </div>
              <Button
                variant="outline"
                className="gap-2 h-12"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filtros
                {hasActiveFilters && (
                  <Badge className="bg-secondary text-secondary-foreground ml-1">
                    {[selectedCategory, selectedRisk, selectedStatus].filter(Boolean).length + (search ? 1 : 0)}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="card-premium rounded-xl p-6 mb-6 animate-fade-in">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-foreground">Filtrar por</h3>
                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-2 text-muted-foreground">
                      <X className="w-4 h-4" />
                      Limpar filtros
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Categories */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">Categoria</p>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <Badge
                          key={category}
                          variant="outline"
                          className={cn(
                            "cursor-pointer transition-colors",
                            selectedCategory === category
                              ? "bg-secondary text-secondary-foreground border-secondary"
                              : "hover:border-secondary/50"
                          )}
                          onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                        >
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Risk Level */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">Nível de Risco</p>
                    <div className="flex flex-wrap gap-2">
                      {riskLevels.map((risk) => (
                        <Badge
                          key={risk}
                          variant="outline"
                          className={cn(
                            "cursor-pointer transition-colors capitalize",
                            selectedRisk === risk
                              ? "bg-secondary text-secondary-foreground border-secondary"
                              : "hover:border-secondary/50"
                          )}
                          onClick={() => setSelectedRisk(selectedRisk === risk ? null : risk)}
                        >
                          {risk}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">Status</p>
                    <div className="flex flex-wrap gap-2">
                      {statuses.map((status) => (
                        <Badge
                          key={status.value}
                          variant="outline"
                          className={cn(
                            "cursor-pointer transition-colors",
                            selectedStatus === status.value
                              ? "bg-secondary text-secondary-foreground border-secondary"
                              : "hover:border-secondary/50"
                          )}
                          onClick={() => setSelectedStatus(selectedStatus === status.value ? null : status.value)}
                        >
                          {status.label}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Results */}
          <div className="mb-6">
            <p className="text-muted-foreground">
              {filteredProjects.length} projeto{filteredProjects.length !== 1 ? "s" : ""} encontrado{filteredProjects.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} delay={index * 50} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                Nenhum projeto encontrado com os filtros selecionados.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Limpar filtros
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
