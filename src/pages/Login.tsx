import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Shield } from "lucide-react";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="inline-block mb-8">
            <Logo size="lg" />
          </Link>

          <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
            {isLogin ? "Bem-vindo de volta" : "Crie sua conta"}
          </h1>
          <p className="text-muted-foreground mb-8">
            {isLogin 
              ? "Acesse sua conta para gerenciar seus investimentos" 
              : "Comece a investir nas melhores oportunidades"}
          </p>

          <form className="space-y-6">
            {!isLogin && (
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Nome completo
                </label>
                <Input 
                  type="text"
                  placeholder="Seu nome"
                  className="h-12"
                />
              </div>
            )}

            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12 h-12"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12 h-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Checkbox id="remember" />
                  <label htmlFor="remember" className="text-sm text-muted-foreground">
                    Lembrar de mim
                  </label>
                </div>
                <a href="#" className="text-sm text-secondary hover:underline">
                  Esqueceu a senha?
                </a>
              </div>
            )}

            {!isLogin && (
              <div className="flex items-start gap-2">
                <Checkbox id="terms" className="mt-1" />
                <label htmlFor="terms" className="text-sm text-muted-foreground">
                  Li e aceito os{" "}
                  <a href="#" className="text-secondary hover:underline">Termos de Uso</a>
                  {" "}e a{" "}
                  <a href="#" className="text-secondary hover:underline">Política de Privacidade</a>
                </label>
              </div>
            )}

            <Button variant="gold" size="lg" className="w-full gap-2">
              {isLogin ? "Entrar" : "Criar conta"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground">
              {isLogin ? "Não tem uma conta?" : "Já tem uma conta?"}{" "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-secondary hover:underline font-medium"
              >
                {isLogin ? "Cadastre-se" : "Faça login"}
              </button>
            </p>
          </div>

          {/* Security Badge */}
          <div className="mt-12 flex items-center justify-center gap-3 text-muted-foreground">
            <Shield className="w-5 h-5 text-success" />
            <span className="text-sm">Conexão segura com criptografia SSL</span>
          </div>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-card relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12 text-center">
          <div className="max-w-md">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Invista com{" "}
              <span className="text-gradient-gold">inteligência</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              Acesse projetos exclusivos de tecnologia com retornos acima do mercado e total transparência.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="card-premium rounded-xl p-6 text-left">
                <p className="stat-value text-3xl text-secondary mb-1">37%</p>
                <p className="text-sm text-muted-foreground">Retorno médio anual</p>
              </div>
              <div className="card-premium rounded-xl p-6 text-left">
                <p className="stat-value text-3xl text-foreground mb-1">18</p>
                <p className="text-sm text-muted-foreground">Meses de payback médio</p>
              </div>
              <div className="card-premium rounded-xl p-6 text-left">
                <p className="stat-value text-3xl text-foreground mb-1">R$ 25M+</p>
                <p className="text-sm text-muted-foreground">Investidos na plataforma</p>
              </div>
              <div className="card-premium rounded-xl p-6 text-left">
                <p className="stat-value text-3xl text-foreground mb-1">200+</p>
                <p className="text-sm text-muted-foreground">Investidores ativos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
