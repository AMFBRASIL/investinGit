import { Logo } from "./Logo";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Logo size="lg" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Conectando investidores estratégicos às melhores oportunidades de investimento em tecnologia.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-sans font-semibold text-foreground mb-4">Navegação</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/marketplace" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Projetos
                </Link>
              </li>
              <li>
                <Link to="/simulator" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Simulador
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Ferramentas
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-sans font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Disclaimer Financeiro
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-secondary text-sm transition-colors">
                  Compliance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans font-semibold text-foreground mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail className="w-4 h-4 text-secondary" />
                contato@investin.com.br
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Phone className="w-4 h-4 text-secondary" />
                +55 (11) 99999-9999
              </li>
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                Av. Paulista, 1000<br />
                São Paulo, SP
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © 2024 Investin. Todos os direitos reservados.
            </p>
            <p className="text-muted-foreground text-xs text-center md:text-right max-w-md">
              Investimentos envolvem riscos. Rentabilidade passada não é garantia de resultados futuros. Leia o disclaimer completo antes de investir.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
