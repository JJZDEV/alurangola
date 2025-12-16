import React, { useState } from 'react';
import { 
  Activity, 
  HeartPulse, 
  Globe, 
  CheckCircle, 
  AlertTriangle, 
  Users, 
  Cpu, 
  Banknote,
  Phone,
  Mail,
  Menu,
  X,
  CalendarCheck,
  MapPin,
  Monitor
} from 'lucide-react';

import { Section } from './components/Section';
import { FinancialChart } from './components/FinancialChart';
import { ChatWidget } from './components/ChatWidget';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Problema', href: '#problem' },
    { label: 'Solução', href: '#solution' },
    { label: 'Plataforma', href: '#software' },
    { label: 'Impacto', href: '#impact' },
    { label: 'Equipe', href: '#team' },
    { label: 'Contatos', href: '#contact' },
  ];

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-600">
      {/* Navigation */}
      <nav className="fixed w-full z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="bg-cyan-500 text-white p-2 rounded-xl shadow-lg shadow-cyan-500/30">
                <Activity size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-slate-900 leading-none tracking-tight">
                  ALURA
                </span>
                <span className="text-[10px] font-semibold text-cyan-600 uppercase tracking-widest">
                  A sua saúde no seu controle
                </span>
              </div>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <a 
                  key={item.label}
                  href={item.href} 
                  className="text-slate-600 hover:text-cyan-600 font-medium transition-colors text-sm uppercase tracking-wide"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-slate-600 hover:text-cyan-600 p-2">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:text-cyan-600 hover:bg-cyan-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50/30">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-cyan-100 text-cyan-700 text-xs font-bold uppercase tracking-wider mb-8 border border-cyan-200">
            Sistema de Pré-diagnóstico Hospitalar
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-8">
            Triagem Inteligente,<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
              Atendimento Eficiente
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Combatendo as enchentes hospitalares através de tecnologia de ponta. 
            Sensores biométricos e diagnóstico remoto para salvar vidas.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#solution" 
              className="px-8 py-4 rounded-xl bg-cyan-600 text-white font-bold hover:bg-cyan-700 transition-all shadow-xl shadow-cyan-500/20 hover:shadow-cyan-500/30 transform hover:-translate-y-1"
            >
              Conheça a Solução
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-xl bg-white text-slate-700 font-bold border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
            >
              Fale Conosco
            </a>
          </div>
        </div>
      </div>

      {/* Problem Section (Slide 4) */}
      <Section id="problem" title="A Problemática" subtitle="O desafio das enchentes hospitalares">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
              <h3 className="text-xl font-bold text-red-900 mb-2">Crise no Atendimento</h3>
              <p className="text-red-800">
                O projecto surgiu devido a acontecimentos constantes que se passam nos hospitais, repercutindo bastante nas mídias nacionais.
              </p>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed">
              Enchentes, longas filas de espera e, infelizmente, óbitos decorrentes da falta de atendimento imediato são realidades que buscamos transformar.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                <strong className="block text-slate-900 mb-1">Fonte: Jornal da Zimbo</strong>
                <span className="text-sm text-slate-500">Relatos de pacientes em salas de espera.</span>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
                <strong className="block text-slate-900 mb-1">Fonte: DW África</strong>
                <span className="text-sm text-slate-500">Hospitais e morgues com registo de enchentes.</span>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            {/* Placeholder for Slide 4 Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-200 rounded-2xl h-48 w-full flex items-center justify-center overflow-hidden relative group">
                 <img src="https://images.unsplash.com/photo-1516574187841-69301976e499?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Hospital Crowded" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"/>
                 <div className="relative z-10 bg-black/50 p-2 rounded text-white text-xs font-bold">Imagem Slide 4 (Zimbo)</div>
              </div>
              <div className="bg-slate-200 rounded-2xl h-48 w-full flex items-center justify-center overflow-hidden relative group mt-8">
                 <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Hospital Waiting" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"/>
                 <div className="relative z-10 bg-black/50 p-2 rounded text-white text-xs font-bold">Imagem Slide 4 (Angola)</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Solution Section (Hardware - Slide 8 & 9) */}
      <Section id="solution" title="O Aparelho Alura" subtitle="Hardware de monitoramento avançado" className="bg-slate-50" lightBackground={false}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
           <div className="relative">
              {/* Placeholder for Slide 8/9 Images */}
              <div className="bg-white p-2 rounded-3xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 border border-slate-100">
                 <div className="bg-slate-200 rounded-2xl h-80 w-full flex items-center justify-center overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Prototype Device" className="absolute inset-0 w-full h-full object-cover"/>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <span className="text-white font-bold text-center px-4">Imagem do Protótipo (Slide 8)<br/>(Versão 3 com Teclado Numérico)</span>
                    </div>
                 </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-slate-100 max-w-xs">
                 <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Componentes</p>
                 <div className="flex gap-2">
                    <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs" title="Termômetro">T</span>
                    <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-xs" title="Oxímetro">O</span>
                    <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-xs" title="Frequencímetro">F</span>
                 </div>
              </div>
           </div>
           
           <div className="space-y-8">
              <div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">Evolução do Protótipo</h3>
                 <p className="text-slate-600">
                    Desenvolvemos múltiplas versões do hardware para garantir precisão e facilidade de uso. O dispositivo integra sensores vitais para uma análise completa.
                 </p>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                 <div className="flex items-start gap-4">
                    <div className="bg-cyan-100 p-3 rounded-xl text-cyan-600 mt-1">
                       <Cpu size={24} />
                    </div>
                    <div>
                       <h4 className="font-bold text-slate-900">Sensores Integrados</h4>
                       <p className="text-sm text-slate-600 mt-1">Termômetro, Frequencímetro, Oxímetro e Eletrocardiograma conectados em uma única unidade.</p>
                    </div>
                 </div>
                 
                 <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-xl text-blue-600 mt-1">
                       <Activity size={24} />
                    </div>
                    <div>
                       <h4 className="font-bold text-slate-900">Interatividade</h4>
                       <p className="text-sm text-slate-600 mt-1">Teclado numérico para autenticação do usuário e tela LCD para instruções imediatas.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </Section>

      {/* Software Section (Slide 10 & 11) */}
      <Section id="software" title="Plataforma Digital" subtitle="Interface de Gestão e Triagem">
         <div className="flex flex-col gap-12">
            <div className="text-center max-w-3xl mx-auto">
               <p className="text-lg text-slate-600">
                  Um ambiente web completo para médicos e pacientes. O sistema processa os dados dos sensores e o histórico médico para gerar pré-diagnósticos e alertas de gravidade.
               </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               {/* Dashboard Image Placeholder */}
               <div className="bg-slate-900 rounded-2xl p-2 shadow-2xl border border-slate-800">
                  <div className="bg-slate-800 rounded-xl overflow-hidden h-64 relative group">
                     <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Dashboard Chart" className="absolute inset-0 w-full h-full object-cover opacity-90"/>
                     <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-100 hover:opacity-0 transition-opacity duration-300">
                        <span className="text-white font-bold px-6 py-2 border-2 border-white/30 rounded-full backdrop-blur-sm">Dashboard: Gráficos Vitais (Slide 11)</span>
                     </div>
                  </div>
                  <p className="text-slate-400 text-xs text-center mt-3 mb-1">Monitoramento em tempo real de temperatura e batimentos</p>
               </div>

               {/* Patient List Image Placeholder */}
               <div className="bg-white rounded-2xl p-2 shadow-2xl border border-slate-200">
                  <div className="bg-slate-50 rounded-xl overflow-hidden h-64 relative group">
                     <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100 text-slate-400">
                        <Monitor size={48} className="mb-2 opacity-50"/>
                        <span className="font-semibold">Interface Lista de Pacientes (Slide 11)</span>
                        <span className="text-xs mt-2 text-center max-w-xs">Tabela com classificação de gravidade (Crítico, Assécuvel) e status de atendimento</span>
                     </div>
                  </div>
                   <p className="text-slate-500 text-xs text-center mt-3 mb-1">Sistema de priorização baseado no Código de Manchester</p>
               </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mt-8">
               <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center hover:border-cyan-200 transition-colors">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                     <CheckCircle size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900">Pré-diagnóstico</h4>
                  <p className="text-sm text-slate-600 mt-2">Geração automática de receitas ou instruções para casos leves.</p>
               </div>
               <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center hover:border-cyan-200 transition-colors">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-600">
                     <AlertTriangle size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900">Alertas de Gravidade</h4>
                  <p className="text-sm text-slate-600 mt-2">Classificação automática para priorizar atendimentos urgentes.</p>
               </div>
               <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center hover:border-cyan-200 transition-colors">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                     <Globe size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900">Acesso Remoto</h4>
                  <p className="text-sm text-slate-600 mt-2">Login seguro para médicos e pacientes via web.</p>
               </div>
            </div>
         </div>
      </Section>

      {/* Impact & Viability Sections Wrapper */}
      <div className="bg-slate-50">
        <Section id="impact" title="Impacto e Viabilidade">
            <div className="flex flex-col gap-16">
                
                {/* Impact */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                           <Users className="text-cyan-500" /> Sociedade
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           Redução significativa das filas e garantia de que os recursos hospitalares sejam usados por quem realmente precisa.
                        </p>
                    </div>
                    <div className="bg-cyan-600 text-white p-8 rounded-2xl shadow-lg transform md:-translate-y-4">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                           <Activity className="text-white" /> Resultados
                        </h3>
                        <p className="text-cyan-50 text-sm leading-relaxed mb-4">
                           Testes realizados no <strong>Posto Médico Marru e Família</strong> e <strong>Clínica Endiama</strong> demonstraram a eficácia do sistema na triagem inicial.
                        </p>
                        <div className="flex gap-2 text-xs font-semibold bg-cyan-700/50 p-2 rounded-lg inline-block">
                           <span>EFICIÊNCIA COMPROVADA</span>
                        </div>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                         <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                           <Banknote className="text-green-500" /> Financeiro
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           Orçamento estimado em <strong>15 Milhões Kz</strong> para cobrir pesquisa, prototipagem e lançamento, com retorno previsto em 24 meses.
                        </p>
                    </div>
                </div>

                {/* Financial Chart */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                   <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div>
                         <h3 className="text-xl font-bold text-slate-900 mb-4">Planejamento de Recursos</h3>
                         <p className="text-slate-600 mb-6">
                            A alocação estratégica de recursos é fundamental para o sucesso do projeto, com foco majoritário no desenvolvimento e validação técnica.
                         </p>
                         <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-slate-700">
                               <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                               Investigação (20%)
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-700">
                               <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                               Desenvolvimento (60%)
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-700">
                               <div className="w-3 h-3 rounded-full bg-green-500"></div>
                               Marketing e Lançamento (20%)
                            </li>
                         </ul>
                      </div>
                      <div className="h-64">
                         <FinancialChart />
                      </div>
                   </div>
                </div>

            </div>
        </Section>
      </div>

      {/* Team Section (Slide 16) */}
      <Section id="team" title="Equipe e Parceiros">
         <div className="flex flex-col gap-12">
            {/* Developers */}
            <div className="text-center">
               <h3 className="text-xl font-bold text-slate-900 mb-8">Desenvolvedores</h3>
               <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                  {/* Fabio */}
                  <div className="group">
                     <div className="w-32 h-32 rounded-full bg-slate-200 mx-auto mb-4 overflow-hidden border-4 border-white shadow-lg group-hover:border-cyan-500 transition-colors">
                        {/* Placeholder for Fabio's photo */}
                        <img src="https://placehold.co/150x150?text=Fabio" alt="Fábio Adão Teixeira" className="w-full h-full object-cover"/>
                     </div>
                     <h4 className="font-bold text-slate-900">Fábio Adão Teixeira</h4>
                     <p className="text-cyan-600 text-sm">Desenvolvedor</p>
                  </div>
                  
                  {/* Jacinto */}
                  <div className="group">
                     <div className="w-32 h-32 rounded-full bg-slate-200 mx-auto mb-4 overflow-hidden border-4 border-white shadow-lg group-hover:border-cyan-500 transition-colors">
                         {/* Placeholder for Jacinto's photo */}
                         <img src="https://placehold.co/150x150?text=Jacinto" alt="Jacinto José Zinga" className="w-full h-full object-cover"/>
                     </div>
                     <h4 className="font-bold text-slate-900">Jacinto José Zinga</h4>
                     <p className="text-cyan-600 text-sm">Desenvolvedor</p>
                  </div>
               </div>
            </div>
            
            <div className="h-px bg-slate-100 w-full max-w-2xl mx-auto"></div>

            {/* Partners/Support */}
            <div className="text-center">
               <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">Apoio Institucional</h3>
               <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                   {/* ITEL */}
                   <div className="flex flex-col items-center gap-2">
                       <div className="h-16 w-16 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-400">ITEL</div>
                       <span className="text-xs font-semibold">ITEL</span>
                   </div>
                   {/* Clinica */}
                   <div className="flex flex-col items-center gap-2">
                       <div className="h-16 w-16 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-400 text-xs text-center p-1">Sagrada<br/>Esperança</div>
                       <span className="text-xs font-semibold">Clínica Sagrada Esperança</span>
                   </div>
                   {/* Tecmicro */}
                   <div className="flex flex-col items-center gap-2">
                       <div className="h-16 w-16 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-400 text-xs">TECMICRO</div>
                       <span className="text-xs font-semibold">Tecmicro</span>
                   </div>
               </div>
            </div>
         </div>
      </Section>

      {/* Footer/Contact */}
      <footer id="contact" className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                <div>
                    <div className="flex items-center gap-2 mb-6 text-white">
                        <div className="bg-cyan-600 p-1.5 rounded-lg">
                           <Activity size={20} />
                        </div>
                        <span className="text-xl font-bold">ALURA</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Sistema de Pré-diagnóstico Hospitalar.<br/>
                        Inovação tecnológica para salvar vidas e otimizar a saúde pública em Angola.
                    </p>
                </div>
                
                <div>
                    <h3 className="text-white font-semibold mb-6">Contactos</h3>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-center gap-3 hover:text-cyan-400 transition-colors">
                            <Phone size={16} className="text-cyan-500"/>
                            <span>+244 923 358 487</span>
                        </li>
                        <li className="flex items-center gap-3 hover:text-cyan-400 transition-colors">
                            <Phone size={16} className="text-cyan-500"/>
                            <span>+244 954 610 474</span>
                        </li>
                        <li className="flex items-center gap-3 hover:text-cyan-400 transition-colors">
                            <Phone size={16} className="text-cyan-500"/>
                            <span>+244 954 076 219</span>
                        </li>
                        <li className="flex items-center gap-3 hover:text-cyan-400 transition-colors">
                            <Mail size={16} className="text-cyan-500"/>
                            <a href="mailto:jacintojose2003@gmail.com">jacintojose2003@gmail.com</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-semibold mb-6">Desenvolvimento</h3>
                    <div className="flex items-start gap-3">
                        <MapPin size={16} className="text-cyan-500 mt-1"/>
                        <span className="text-sm">Luanda, Angola<br/>Instituto de Telecomunicações (ITEL)</span>
                    </div>
                </div>
            </div>
            
            <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs text-slate-600">
                <p>&copy; {new Date().getFullYear()} ALURA - Sistema de Pré-diagnóstico Hospitalar.</p>
            </div>
        </div>
      </footer>

      {/* AI Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default App;