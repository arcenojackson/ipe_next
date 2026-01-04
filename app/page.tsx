import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image
                src="/logo.png"
                alt="Logo IPE"
                width={60}
                height={60}
                className="object-contain"
              />
              <div>
                <h1 className="text-xl font-semibold">Igreja Presbiteriana</h1>
                <p className="text-sm text-white/70">IPE</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-6">
              <a href="#sobre" className="text-white/80 hover:text-white transition-colors">
                Sobre
              </a>
              <a href="#cultos" className="text-white/80 hover:text-white transition-colors">
                Cultos
              </a>
              <a href="#ministerios" className="text-white/80 hover:text-white transition-colors">
                Ministérios
              </a>
              <a href="#contato" className="text-white/80 hover:text-white transition-colors">
                Contato
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <Image
              src="/logo.png"
              alt="Logo IPE"
              width={120}
              height={120}
              className="object-contain"
            />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            Bem-vindo à Igreja Presbiteriana
          </h2>
          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto">
            Uma comunidade dedicada a servir a Deus e proclamar o Evangelho de Jesus Cristo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#cultos"
              className="px-8 py-4 bg-[#2F4F2F] hover:bg-[#3a603a] text-white font-semibold rounded-lg transition-colors"
            >
              Horários de Culto
            </a>
            <a
              href="#sobre"
              className="px-8 py-4 border border-white/20 hover:bg-white/5 text-white font-semibold rounded-lg transition-colors"
            >
              Conheça-nos
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-4 bg-[#111828]">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Sobre Nossa Igreja
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#1B2435] p-8 rounded-2xl">
              <h4 className="text-xl font-semibold mb-4 text-[#6B8E23]">
                Nossa Missão
              </h4>
              <p className="text-white/80 leading-relaxed">
                Proclamar o Evangelho de Jesus Cristo, discipular crentes e servir nossa comunidade 
                com amor e dedicação, sempre guiados pela Palavra de Deus.
              </p>
            </div>
            <div className="bg-[#1B2435] p-8 rounded-2xl">
              <h4 className="text-xl font-semibold mb-4 text-[#6B8E23]">
                Nossa Visão
              </h4>
              <p className="text-white/80 leading-relaxed">
                Ser uma igreja que transforma vidas através do poder do Evangelho, formando 
                discípulos comprometidos com o Reino de Deus e o serviço ao próximo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="cultos" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Horários de Culto
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#111828] p-8 rounded-2xl border border-white/10">
              <h4 className="text-2xl font-semibold mb-4">Culto Dominical</h4>
              <p className="text-white/70 mb-4">Domingos</p>
              <p className="text-[#6B8E23] text-xl font-semibold">09:00 - Escola Bíblica</p>
              <p className="text-[#6B8E23] text-xl font-semibold mt-2">10:30 - Culto Matutino</p>
            </div>
            <div className="bg-[#111828] p-8 rounded-2xl border border-white/10">
              <h4 className="text-2xl font-semibold mb-4">Culto de Oração</h4>
              <p className="text-white/70 mb-4">Quartas-feiras</p>
              <p className="text-[#6B8E23] text-xl font-semibold">19:30</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ministries Section */}
      <section id="ministerios" className="py-20 px-4 bg-[#111828]">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Nossos Ministérios
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#1B2435] p-6 rounded-xl text-center">
              <div className="text-4xl mb-4">👥</div>
              <h4 className="text-lg font-semibold mb-2">Ministério de Jovens</h4>
              <p className="text-white/70 text-sm">Para jovens e adolescentes</p>
            </div>
            <div className="bg-[#1B2435] p-6 rounded-xl text-center">
              <div className="text-4xl mb-4">👨‍👩‍👧‍👦</div>
              <h4 className="text-lg font-semibold mb-2">Ministério Familiar</h4>
              <p className="text-white/70 text-sm">Famílias unidas em Cristo</p>
            </div>
            <div className="bg-[#1B2435] p-6 rounded-xl text-center">
              <div className="text-4xl mb-4">🎵</div>
              <h4 className="text-lg font-semibold mb-2">Ministério de Música</h4>
              <p className="text-white/70 text-sm">Louvando a Deus</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Entre em Contato
          </h3>
          <div className="bg-[#111828] p-8 rounded-2xl border border-white/10 max-w-2xl mx-auto">
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold mb-2 text-[#6B8E23]">Endereço</h4>
                <p className="text-white/80">Rua Exemplo, 123 - Bairro, Cidade - Estado</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-[#6B8E23]">Telefone</h4>
                <p className="text-white/80">(00) 0000-0000</p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-2 text-[#6B8E23]">Email</h4>
                <p className="text-white/80">contato@igrejapresbiteriana.com.br</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4 bg-[#111828]">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-white/60">
            © {new Date().getFullYear()} Igreja Presbiteriana - IPE. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
