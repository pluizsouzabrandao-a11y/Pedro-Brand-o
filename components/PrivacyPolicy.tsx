import React, { useEffect } from 'react';
import { ShieldCheck, Lock, FileText, Mail, UserCheck, ArrowLeft, Scale, CheckCircle2 } from 'lucide-react';
import { navigateTo } from '../utils/navigation';

export const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-20 bg-navy-950 min-h-screen relative overflow-hidden text-slate-300">
      {/* Background Decorativo */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Botão de Voltar */}
        <button
          onClick={() => navigateTo('/')}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-navy-900 border border-slate-800 rounded-sm text-sm font-medium text-slate-300 hover:text-gold-400 hover:border-gold-500/50 transition-all duration-300 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Voltar para a Página Inicial
        </button>

        {/* Banner do Título */}
        <div className="mb-10">
          <div className="inline-block px-3 py-1 mb-4 border border-gold-500/30 rounded-full bg-navy-900/50 backdrop-blur-sm">
            <span className="text-gold-500 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Proteção de Dados e Transparência
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
            Política de Privacidade
          </h1>
          <p className="text-slate-400 text-sm md:text-base">
            Dr. Jhonatha Reis Advocacia Trabalhista &bull; OAB/SP 540.147
          </p>
          <p className="text-xs text-slate-500 mt-2">
            Última atualização: Julho de 2026
          </p>
        </div>

        {/* Card Conteúdo Principal */}
        <div className="bg-navy-900 border border-slate-800 p-8 md:p-12 rounded-sm shadow-2xl relative space-y-10">
          {/* Efeito de brilho na borda superior */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600"></div>

          {/* Introdução */}
          <section className="space-y-4">
            <p className="text-slate-300 leading-relaxed">
              O escritório <strong className="text-slate-100">Dr. Jhonatha Reis Advocacia Trabalhista</strong> valoriza a sua privacidade e se compromete com a segurança, o sigilo e a proteção de todos os dados pessoais fornecidos por você através deste site, em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD - Lei nº 13.709/2018) e com o Código de Ética e Disciplina da OAB.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Esta Política de Privacidade explica detalhadamente como coletamos, utilizamos, armazenamos e protegemos as suas informações ao utilizar o nosso formulário de contato e navegação.
            </p>
          </section>

          {/* 1. Coleta de Dados */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3 text-gold-400 font-serif text-xl font-bold">
              <div className="p-2 bg-navy-950 border border-gold-500/20 rounded-md">
                <FileText className="w-5 h-5 text-gold-500" />
              </div>
              <h2>1. Quais Dados Pessoais Coletamos</h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Por meio do formulário de atendimento e contato disponibilizado em nosso site, coletamos exclusivamente as seguintes informações fornecidas voluntariamente por você:
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 pt-2">
              <li className="flex items-start gap-2.5 p-3.5 bg-navy-950/80 border border-slate-800 rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200"><strong>Nome Completo:</strong> Para sua identificação e atendimento personalizado.</span>
              </li>
              <li className="flex items-start gap-2.5 p-3.5 bg-navy-950/80 border border-slate-800 rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200"><strong>E-mail:</strong> Para envio de respostas e orientações sobre seu caso.</span>
              </li>
              <li className="flex items-start gap-2.5 p-3.5 bg-navy-950/80 border border-slate-800 rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200"><strong>Telefone / WhatsApp:</strong> Para contato direto e agilização da análise jurídica.</span>
              </li>
              <li className="flex items-start gap-2.5 p-3.5 bg-navy-950/80 border border-slate-800 rounded-sm">
                <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200"><strong>Descrição do Caso:</strong> Relato dos fatos trabalhistas para avaliação preliminar.</span>
              </li>
            </ul>
          </section>

          {/* 2. Finalidade */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3 text-gold-400 font-serif text-xl font-bold">
              <div className="p-2 bg-navy-950 border border-gold-500/20 rounded-md">
                <UserCheck className="w-5 h-5 text-gold-500" />
              </div>
              <h2>2. Finalidade e Uso dos Dados</h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Todos os dados pessoais coletados são utilizados <strong className="text-slate-100">exclusivamente para o atendimento, retorno de contato e análise jurídica preliminar do seu caso trabalhista</strong>.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Não utilizamos seus dados para envio de spams, comunicações de marketing não solicitadas ou qualquer outra finalidade alheia à prestação do serviço solicitado e esclarecimento de dúvidas jurídicas.
            </p>
          </section>

          {/* 3. Não Compartilhamento */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3 text-gold-400 font-serif text-xl font-bold">
              <div className="p-2 bg-navy-950 border border-gold-500/20 rounded-md">
                <ShieldCheck className="w-5 h-5 text-gold-500" />
              </div>
              <h2>3. Não Compartilhamento com Terceiros</h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Garantimos categoricamente que <strong className="text-slate-100">seus dados pessoais não são vendidos, comercializados, alugados nem compartilhados com terceiros</strong> para fins comerciais ou publicitários.
            </p>
            <p className="text-slate-300 leading-relaxed">
              As informações só poderão ser compartilhadas caso haja obrigação estritamente legal, ordem judicial expressa ou requisição de autoridade pública competente nos termos da legislação brasileira.
            </p>
          </section>

          {/* 4. Segurança e Criptografia */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3 text-gold-400 font-serif text-xl font-bold">
              <div className="p-2 bg-navy-950 border border-gold-500/20 rounded-md">
                <Lock className="w-5 h-5 text-gold-500" />
              </div>
              <h2>4. Segurança da Informação e Conexão HTTPS</h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Nosso site é protegido por protocolos modernos de segurança e utiliza conexão totalmente criptografada <strong className="text-slate-100">HTTPS (SSL/TLS)</strong>, garantindo que o tráfego de suas informações ocorra com total privacidade e inacessível por terceiros.
            </p>
            <div className="p-4 bg-gold-600/10 border border-gold-500/20 rounded-sm flex items-start gap-3">
              <Scale className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
              <p className="text-gold-200 text-sm leading-relaxed">
                <strong>Sigilo Profissional da Advocacia:</strong> Todas as informações enviadas estão resguardadas pelo sigilo profissional advogado-cliente, conforme previsto na Lei nº 8.906/1994 (Estatuto da OAB) e no Código de Ética e Disciplina.
              </p>
            </div>
          </section>

          {/* 5. Direitos do Usuário (Alteração/Exclusão) */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-3 text-gold-400 font-serif text-xl font-bold">
              <div className="p-2 bg-navy-950 border border-gold-500/20 rounded-md">
                <Mail className="w-5 h-5 text-gold-500" />
              </div>
              <h2>5. Alteração e Exclusão de Dados (Seus Direitos LGPD)</h2>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Como titular dos seus dados pessoais, você possui o direito de confirmar a existência de tratamento, acessar, corrigir, atualizar ou <strong className="text-slate-100">solicitar a exclusão definitiva</strong> de suas informações do nosso banco de dados a qualquer momento.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Para exercer seus direitos de alteração ou exclusão, basta entrar em contato enviando um e-mail diretamente para o nosso endereço oficial:
            </p>
            <div className="p-4 bg-navy-950 border border-slate-800 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider block font-semibold">E-mail do Escritório:</span>
                <a href="mailto:jhonathareisdr@gmail.com" className="text-gold-400 font-bold hover:text-gold-300 transition-colors text-base">
                  jhonathareisdr@gmail.com
                </a>
              </div>
              <a
                href="mailto:jhonathareisdr@gmail.com?subject=Solicita%C3%A7%C3%A3o%20LGPD%20-%20Exclus%C3%A3o/Altera%C3%A7%C3%A3o%20de%20Dados"
                className="px-4 py-2 bg-gold-600 text-navy-950 font-bold text-xs rounded-sm hover:bg-gold-500 transition-colors shrink-0"
              >
                Solicitar Exclusão ou Alteração
              </a>
            </div>
          </section>

          {/* 6. Contato */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <h2 className="text-gold-400 font-serif text-xl font-bold">6. Contato do Encarregado de Dados / Escritório</h2>
            <p className="text-slate-300 leading-relaxed">
              Caso tenha qualquer dúvida sobre esta Política de Privacidade ou sobre o tratamento de seus dados pessoais, estamos à disposição:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-navy-950 border border-slate-800 rounded-sm">
                <span className="text-xs text-gold-500 uppercase tracking-widest font-bold block mb-1">E-mail Oficial</span>
                <p className="text-white text-sm font-medium">jhonathareisdr@gmail.com</p>
              </div>
              <div className="p-4 bg-navy-950 border border-slate-800 rounded-sm">
                <span className="text-xs text-gold-500 uppercase tracking-widest font-bold block mb-1">Telefone / WhatsApp</span>
                <p className="text-white text-sm font-medium">(11) 97454-5194</p>
              </div>
            </div>
          </section>

          {/* Botão Final de Voltar */}
          <div className="pt-8 border-t border-slate-800 flex justify-center">
            <button
              onClick={() => navigateTo('/')}
              className="px-8 py-3 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-navy-950 font-bold rounded-sm shadow-lg hover:shadow-gold-500/20 transition-all duration-300 cursor-pointer"
            >
              VOLTAR PARA O SITE PRINCIPAL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
