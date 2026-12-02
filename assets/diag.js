/* Diagnostics Actalan — moteur v4, trilingue (français, anglais, portugais). Aucune donnée n'est envoyée : tout reste dans le navigateur. */
(function () {
  'use strict';
  var SC = { M: 3, P: 2, E: 1, R: 0 };
  /* Textes du moteur dans la langue de la page (attribut lang de <html>) : français par défaut, anglais, portugais.
     Les phrases à nombre ou à pluriel sont de petites fonctions, pour que l'ordre des mots reste juste dans chaque langue. */
  var lang = (document.documentElement.lang || 'fr').slice(0, 2);
  if (lang !== 'en' && lang !== 'pt') lang = 'fr';
  var T = {
    fr: {
      locale: 'fr-FR',
      hub: 'diagnostics.html',
      LAB: { M: 'Maîtrisé', P: 'Partiel', E: 'En cours', R: 'Rien de formalisé', U: 'Je ne sais pas', NA: 'Non applicable' },
      DESC: { M: 'en place, documenté, vérifié', P: 'en place sur une partie du périmètre, ou sans preuve', E: 'identifié, travaux lancés, pas encore opérationnel', R: 'ou très manuel' },
      PROF: { M: 'Maîtrisé', S: 'En structuration', F: 'Fragile', V: 'Vision incomplète' },
      count: function (n) { return n + (n > 1 ? ' diagnostics' : ' diagnostic'); },
      wiped: 'Réponses effacées de ce navigateur',
      info: function (l, v) { return l + ' : ' + v; },
      introTitle: '7 questions pour situer votre organisation',
      introText: 'Vous répondez sur une échelle simple, de « Maîtrisé » à « Rien de formalisé ». Le résultat s’affiche immédiatement : profil, priorités, pistes d’action. Vous pourrez ensuite approfondir avec la grille complète de 30 points, dimension par dimension.',
      tick1: '3 à 5 minutes, sans adresse électronique',
      tick2: 'Vos réponses restent dans votre navigateur : rien n’est envoyé à Actalan',
      tick3: 'Un résultat fondé sur vos seules réponses : ni audit, ni avis juridique',
      resume: 'Reprendre où j’en étais',
      restart: 'Recommencer',
      start: 'Commencer le diagnostic',
      wipeSaved: 'Effacer mes réponses enregistrées dans ce navigateur',
      beforeStart: 'Avant de commencer',
      back: '← Précédent',
      dimLabel: function (i, t) { return 'Dimension ' + i + ' sur 6 · ' + t; },
      express: 'Diagnostic express',
      planBtn: 'Sommaire des dimensions',
      hint: 'Clavier : 1 à 4, 0 pour « Je ne sais pas »',
      planHead: 'Grille complète · réponses données',
      planTitle: 'Les six dimensions',
      planText: 'Vos réponses du diagnostic express sont reprises. Avancez dans l’ordre, ou choisissez la dimension par laquelle commencer ; vous pouvez revenir sur chaque réponse.',
      na: 'Sans objet',
      todo: 'À faire',
      outOf: function (a, n) { return a + ' sur ' + n; },
      complete: 'Complète',
      seeResult: 'Voir le résultat',
      cont: 'Continuer',
      backExpress: '← Résultat express',
      outScope: 'Hors périmètre',
      exitTitle: 'Ce diagnostic ne vous concerne pas a priori.',
      exitFiches: 'Pour comprendre l’échéance : ',
      otherDiags: 'Voir les autres diagnostics',
      whyCrit: 'La question critique a reçu la réponse « Rien de formalisé » : le profil ne peut pas dépasser « Fragile », quelles que soient les autres réponses.',
      whyPartial: function (s, n) { return 'Vision partiellement incomplète : ' + s + ' réponses exploitables sur ' + n + '.'; },
      whyMin: function (s, n, min) { return 'Seules ' + s + ' questions sur ' + n + ' ont reçu une réponse exploitable (il en faut au moins ' + min + ').'; },
      whyIdx: 'Vos réponses se situent majoritairement entre « En cours » et « Rien de formalisé ».',
      whyNR: function (nR, n) { return nR + ' réponses « Rien de formalisé » sur ' + n + ' questions.'; },
      whyM: 'Vos réponses sont en majorité « Maîtrisé », sans point bloquant.',
      whySomeU: function (nU) { return nU + (nU > 1 ? ' questions restent' : ' question reste') + ' sans réponse : à éclaircir.'; },
      capR: 'au moins une réponse « Rien de formalisé »',
      capE: 'des réponses « En cours »',
      capM: 'moins de 60 % de réponses « Maîtrisé »',
      capCritU: 'la question critique sans réponse',
      capU: function (nU, n) { return 'trop de questions sans réponse (' + nU + ' sur ' + n + ')'; },
      whyCaps: function (m) { return 'Le niveau d’ensemble est élevé, mais le profil « Maîtrisé » n’est pas retenu : ' + m.join(', ') + '.'; },
      whyS: 'Des éléments sont en place ; d’autres restent partiels, en cours ou absents.',
      reveal: 'Ce qu’une réponse faible peut révéler :',
      piste: 'Piste :',
      printHead: function (court, date) { return 'Actalan · Diagnostic ' + court + ' · ' + date; },
      resHead: function (grid, n) { return grid ? 'Résultat de la grille complète · ' + n + ' questions' : 'Résultat express · ' + n + ' questions'; },
      profile: 'Profil : ',
      fromAnswers: 'D’après vos réponses :',
      whyTitle: 'Pourquoi ce profil.',
      critAlert: 'Alerte critique',
      prio1: ' · priorité n° 1',
      critU: 'Question critique sans réponse',
      critUEnd: ' C’est le premier point à éclaircir.',
      extraAlert: 'Alerte complémentaire',
      dimsTitle: 'Maturité déclarée par dimension',
      dimsSmall: '(indice indicatif sur 100)',
      prioTitle: function (merged, n) { return merged ? 'Vos priorités suivantes' : (n === 1 ? 'Votre priorité' : 'Vos ' + (n === 2 ? 'deux' : 'trois') + ' priorités'); },
      noWeak: 'Aucun point de vigilance ne ressort de vos réponses. Il est possible qu’il n’y ait rien à changer.',
      otherWeak: 'Autres points de vigilance',
      unknownTitle: 'Points à éclaircir',
      unknownSmall: '(réponses « Je ne sais pas »)',
      more: function (n) { return '… et ' + n + ' autres, visibles dans le détail de vos réponses.'; },
      actions: 'Pistes d’action',
      limitsTitle: 'Ce que ce diagnostic ne dit pas',
      oblig: 'Ce résultat repose uniquement sur vos réponses. Il ne constitue ni un audit, ni un avis juridique, ni une attestation de conformité.',
      deepen: 'Approfondir : grille de 30 points',
      talk: 'Échanger avec un associé',
      shared: 'Ce qui sera partagé si vous nous écrivez',
      openMail: 'Ouvrir ma messagerie',
      copyThis: 'Copier ce texte',
      mailNote: 'Votre messagerie s’ouvre avec ce texte, que vous pouvez modifier. Rien n’est envoyé sans vous.',
      gridNote: function (n, extra) { return 'La grille complète reprend vos ' + n + ' réponses et ajoute ' + extra + ' questions, réparties en six dimensions que vous parcourez dans l’ordre de votre choix (environ 10 minutes).'; },
      print: 'Imprimer ou enregistrer en PDF',
      copyRes: 'Copier le résultat',
      review: 'Revoir mes réponses par dimension',
      wipe: 'Effacer mes réponses',
      detail: 'Le détail de vos réponses',
      next: 'Ce qu’Actalan peut faire ensuite',
      expertise: 'L’expertise Actalan associée : ',
      fiches: 'Pour le calendrier et les sources officielles : ',
      sumHead: function (court, grid, n) { return 'Diagnostic Actalan : ' + court + ' (' + (grid ? 'grille complète' : 'express') + ', ' + n + ' questions)'; },
      sumDate: 'Date : ',
      sumProfile: 'Profil : ',
      sumFrom: 'D’après mes réponses : ',
      sumWhy: 'Pourquoi : ',
      sep: ' ; ',
      sumPrio: function (i, t, lab) { return 'Priorité ' + i + ' : ' + t + ' (' + lab + ')'; },
      sumAnswers: 'Réponses : ',
      sumLegend: '  (M maîtrisé, P partiel, E en cours, R rien de formalisé, ? je ne sais pas)',
      sumDims: 'Par dimension : ',
      sumNa: 'sans objet',
      sumOblig: 'Ce résultat repose uniquement sur mes réponses : ni audit, ni avis juridique, ni attestation de conformité.',
      mailSubject: function (court) { return 'Diagnostic ' + court + ' : demande d’échange'; },
      mailIntro: 'Bonjour,\n\nJe souhaite échanger avec un associé sur ce résultat.\n\n',
      mailContact: '\n\nMes coordonnées : \n',
      copied: 'Texte copié'
    },
    en: {
      locale: 'en-GB',
      hub: 'diagnostics.html',
      LAB: { M: 'Under control', P: 'Partial', E: 'In progress', R: 'Nothing formalised', U: 'I don’t know', NA: 'Not applicable' },
      DESC: { M: 'in place, documented, verified', P: 'in place for part of the scope, or without evidence', E: 'identified, work under way, not yet operational', R: 'or highly manual' },
      PROF: { M: 'Under control', S: 'Taking shape', F: 'Fragile', V: 'Incomplete picture' },
      count: function (n) { return n + (n === 1 ? ' diagnostic' : ' diagnostics'); },
      wiped: 'Answers deleted from this browser',
      info: function (l, v) { return l + ': ' + v; },
      introTitle: '7 questions to see where your organisation stands',
      introText: 'You answer on a simple scale, from “Under control” to “Nothing formalised”. The result appears straight away: profile, priorities, suggested actions. You can then go deeper with the full 30-point grid, dimension by dimension.',
      tick1: '3 to 5 minutes, no email address needed',
      tick2: 'Your answers stay in your browser: nothing is sent to Actalan',
      tick3: 'A result based on your answers alone: neither an audit nor legal advice',
      resume: 'Pick up where I left off',
      restart: 'Start again',
      start: 'Start the diagnostic',
      wipeSaved: 'Delete my answers saved in this browser',
      beforeStart: 'Before you start',
      back: '← Previous',
      dimLabel: function (i, t) { return 'Dimension ' + i + ' of 6 · ' + t; },
      express: 'Quick diagnostic',
      planBtn: 'Overview of the dimensions',
      hint: 'Keyboard: 1 to 4, 0 for “I don’t know”',
      planHead: 'Full grid · answers given',
      planTitle: 'The six dimensions',
      planText: 'Your answers from the quick diagnostic are carried over. Work through in order, or choose the dimension to start with; you can go back to any answer.',
      na: 'Not applicable',
      todo: 'To do',
      outOf: function (a, n) { return a + ' of ' + n; },
      complete: 'Complete',
      seeResult: 'See the result',
      cont: 'Continue',
      backExpress: '← Quick result',
      outScope: 'Out of scope',
      exitTitle: 'This diagnostic does not appear to apply to you.',
      exitFiches: 'To understand the deadline: ',
      otherDiags: 'See the other diagnostics',
      whyCrit: 'The critical question was answered “Nothing formalised”: the profile cannot be higher than “Fragile”, whatever the other answers.',
      whyPartial: function (s, n) { return 'Partly incomplete picture: ' + s + (s === 1 ? ' usable answer' : ' usable answers') + ' out of ' + n + '.'; },
      whyMin: function (s, n, min) { return 'Only ' + s + ' of the ' + n + ' questions ' + (s === 1 ? 'has' : 'have') + ' a usable answer (a minimum of ' + min + ' is required).'; },
      whyIdx: 'Most of your answers fall between “In progress” and “Nothing formalised”.',
      whyNR: function (nR, n) { return nR + (nR === 1 ? ' “Nothing formalised” answer' : ' “Nothing formalised” answers') + ' out of ' + n + ' questions.'; },
      whyM: 'Most of your answers are “Under control”, with no blocking point.',
      whySomeU: function (nU) { return nU + (nU === 1 ? ' question remains' : ' questions remain') + ' unanswered: to be clarified.'; },
      capR: 'at least one “Nothing formalised” answer',
      capE: 'some “In progress” answers',
      capM: 'fewer than 60% “Under control” answers',
      capCritU: 'no answer to the critical question',
      capU: function (nU, n) { return 'too many unanswered questions (' + nU + ' out of ' + n + ')'; },
      whyCaps: function (m) { return 'The overall level is high, but the “Under control” profile is not awarded: ' + m.join(', ') + '.'; },
      whyS: 'Some elements are in place; others remain partial, in progress or missing.',
      reveal: 'What a weak answer may reveal:',
      piste: 'Suggested action:',
      printHead: function (court, date) { return 'Actalan · Diagnostic: ' + court + ' · ' + date; },
      resHead: function (grid, n) { return grid ? 'Full grid result · ' + n + ' questions' : 'Quick result · ' + n + ' questions'; },
      profile: 'Profile: ',
      fromAnswers: 'Based on your answers:',
      whyTitle: 'Why this profile.',
      critAlert: 'Critical alert',
      prio1: ' · priority no. 1',
      critU: 'Critical question unanswered',
      critUEnd: ' This is the first point to clarify.',
      extraAlert: 'Additional alert',
      dimsTitle: 'Declared maturity by dimension',
      dimsSmall: '(indicative index out of 100)',
      prioTitle: function (merged, n) { return merged ? (n === 1 ? 'Your next priority' : 'Your next priorities') : (n === 1 ? 'Your priority' : 'Your ' + (n === 2 ? 'two' : 'three') + ' priorities'); },
      noWeak: 'Your answers reveal no points to watch. There may be nothing to change.',
      otherWeak: 'Other points to watch',
      unknownTitle: 'Points to clarify',
      unknownSmall: '(“I don’t know” answers)',
      more: function (n) { return '… and ' + n + ' more, listed under “Your answers in detail”.'; },
      actions: 'Suggested actions',
      limitsTitle: 'What this diagnostic does not tell you',
      oblig: 'This result is based solely on your answers. It is not an audit, legal advice or a certificate of compliance.',
      deepen: 'Go deeper: 30-point grid',
      talk: 'Talk to a partner',
      shared: 'What will be shared if you write to us',
      openMail: 'Open my email',
      copyThis: 'Copy this text',
      mailNote: 'Your email application opens with this text, which you can edit. Nothing is sent unless you send it.',
      gridNote: function (n, extra) { return 'The full grid carries over your ' + n + ' answers and adds ' + extra + ' questions, spread across six dimensions that you work through in the order you choose (about 10 minutes).'; },
      print: 'Print or save as PDF',
      copyRes: 'Copy the result',
      review: 'Review my answers by dimension',
      wipe: 'Delete my answers',
      detail: 'Your answers in detail',
      next: 'What Actalan can do next',
      expertise: 'Related Actalan expertise: ',
      fiches: 'For the timetable and official sources: ',
      sumHead: function (court, grid, n) { return 'Actalan diagnostic: ' + court + ' (' + (grid ? 'full grid' : 'quick') + ', ' + n + ' questions)'; },
      sumDate: 'Date: ',
      sumProfile: 'Profile: ',
      sumFrom: 'Based on my answers: ',
      sumWhy: 'Why: ',
      sep: '; ',
      sumPrio: function (i, t, lab) { return 'Priority ' + i + ': ' + t + ' (' + lab + ')'; },
      sumAnswers: 'Answers: ',
      sumLegend: '  (M under control, P partial, E in progress, R nothing formalised, ? I don’t know)',
      sumDims: 'By dimension: ',
      sumNa: 'not applicable',
      sumOblig: 'This result is based solely on my answers: it is not an audit, legal advice or a certificate of compliance.',
      mailSubject: function (court) { return 'Diagnostic: ' + court + ' – request for a discussion'; },
      mailIntro: 'Hello,\n\nI would like to discuss this result with a partner.\n\n',
      mailContact: '\n\nMy contact details: \n',
      copied: 'Text copied'
    },
    pt: {
      locale: 'pt-PT',
      hub: 'diagnosticos.html',
      LAB: { M: 'Controlado', P: 'Parcial', E: 'Em curso', R: 'Nada formalizado', U: 'Não sei', NA: 'Não aplicável' },
      DESC: { M: 'implementado, documentado, verificado', P: 'implementado numa parte do perímetro, ou sem prova', E: 'identificado, trabalhos lançados, ainda não operacional', R: 'ou muito manual' },
      PROF: { M: 'Controlado', S: 'Em estruturação', F: 'Frágil', V: 'Visão incompleta' },
      count: function (n) { return n + (n === 1 ? ' diagnóstico' : ' diagnósticos'); },
      wiped: 'Respostas apagadas deste navegador',
      info: function (l, v) { return l + ': ' + v; },
      introTitle: '7 perguntas para situar a sua organização',
      introText: 'Responde numa escala simples, de «Controlado» a «Nada formalizado». O resultado aparece de imediato: perfil, prioridades, pistas de ação. Pode depois aprofundar com a grelha completa de 30 pontos, dimensão a dimensão.',
      tick1: '3 a 5 minutos, sem endereço eletrónico',
      tick2: 'As suas respostas ficam no seu navegador: nada é enviado à Actalan',
      tick3: 'Um resultado baseado apenas nas suas respostas: nem auditoria, nem parecer jurídico',
      resume: 'Retomar onde fiquei',
      restart: 'Recomeçar',
      start: 'Iniciar o diagnóstico',
      wipeSaved: 'Apagar as minhas respostas guardadas neste navegador',
      beforeStart: 'Antes de começar',
      back: '← Anterior',
      dimLabel: function (i, t) { return 'Dimensão ' + i + ' de 6 · ' + t; },
      express: 'Diagnóstico rápido',
      planBtn: 'Índice das dimensões',
      hint: 'Teclado: 1 a 4, 0 para «Não sei»',
      planHead: 'Grelha completa · respostas dadas',
      planTitle: 'As seis dimensões',
      planText: 'As suas respostas do diagnóstico rápido são retomadas. Avance pela ordem, ou escolha a dimensão por onde começar; pode voltar a cada resposta.',
      na: 'Não aplicável',
      todo: 'Por fazer',
      outOf: function (a, n) { return a + ' de ' + n; },
      complete: 'Completa',
      seeResult: 'Ver o resultado',
      cont: 'Continuar',
      backExpress: '← Resultado rápido',
      outScope: 'Fora do âmbito',
      exitTitle: 'À partida, este diagnóstico não lhe diz respeito.',
      exitFiches: 'Para compreender o prazo: ',
      otherDiags: 'Ver os outros diagnósticos',
      whyCrit: 'A pergunta crítica recebeu a resposta «Nada formalizado»: o perfil não pode ultrapassar «Frágil», quaisquer que sejam as outras respostas.',
      whyPartial: function (s, n) { return 'Visão parcialmente incompleta: ' + s + (s === 1 ? ' resposta utilizável' : ' respostas utilizáveis') + ' em ' + n + '.'; },
      whyMin: function (s, n, min) { return 'Apenas ' + s + ' das ' + n + ' perguntas ' + (s === 1 ? 'recebeu' : 'receberam') + ' uma resposta utilizável (são necessárias pelo menos ' + min + ').'; },
      whyIdx: 'As suas respostas situam-se maioritariamente entre «Em curso» e «Nada formalizado».',
      whyNR: function (nR, n) { return nR + (nR === 1 ? ' resposta' : ' respostas') + ' «Nada formalizado» em ' + n + ' perguntas.'; },
      whyM: 'As suas respostas são maioritariamente «Controlado», sem ponto bloqueante.',
      whySomeU: function (nU) { return nU + (nU === 1 ? ' pergunta continua' : ' perguntas continuam') + ' sem resposta: a esclarecer.'; },
      capR: 'pelo menos uma resposta «Nada formalizado»',
      capE: 'respostas «Em curso»',
      capM: 'menos de 60% de respostas «Controlado»',
      capCritU: 'a pergunta crítica sem resposta',
      capU: function (nU, n) { return 'demasiadas perguntas sem resposta (' + nU + ' em ' + n + ')'; },
      whyCaps: function (m) { return 'O nível global é elevado, mas o perfil «Controlado» não é atribuído: ' + m.join(', ') + '.'; },
      whyS: 'Há elementos implementados; outros continuam parciais, em curso ou ausentes.',
      reveal: 'O que uma resposta fraca pode revelar:',
      piste: 'Pista:',
      printHead: function (court, date) { return 'Actalan · Diagnóstico ' + court + ' · ' + date; },
      resHead: function (grid, n) { return grid ? 'Resultado da grelha completa · ' + n + ' perguntas' : 'Resultado rápido · ' + n + ' perguntas'; },
      profile: 'Perfil: ',
      fromAnswers: 'De acordo com as suas respostas:',
      whyTitle: 'Porquê este perfil.',
      critAlert: 'Alerta crítico',
      prio1: ' · prioridade n.º 1',
      critU: 'Pergunta crítica sem resposta',
      critUEnd: ' É o primeiro ponto a esclarecer.',
      extraAlert: 'Alerta complementar',
      dimsTitle: 'Maturidade declarada por dimensão',
      dimsSmall: '(índice indicativo em 100)',
      prioTitle: function (merged, n) { return merged ? (n === 1 ? 'A sua prioridade seguinte' : 'As suas prioridades seguintes') : (n === 1 ? 'A sua prioridade' : 'As suas ' + (n === 2 ? 'duas' : 'três') + ' prioridades'); },
      noWeak: 'Nenhum ponto de atenção ressalta das suas respostas. É possível que não haja nada a mudar.',
      otherWeak: 'Outros pontos de atenção',
      unknownTitle: 'Pontos a esclarecer',
      unknownSmall: '(respostas «Não sei»)',
      more: function (n) { return '… e mais ' + n + (n === 1 ? ', visível' : ', visíveis') + ' no detalhe das suas respostas.'; },
      actions: 'Pistas de ação',
      limitsTitle: 'O que este diagnóstico não diz',
      oblig: 'Este resultado assenta apenas nas suas respostas. Não constitui uma auditoria, nem um parecer jurídico, nem uma declaração de conformidade.',
      deepen: 'Aprofundar: grelha de 30 pontos',
      talk: 'Falar com um sócio',
      shared: 'O que será partilhado se nos escrever',
      openMail: 'Abrir o meu correio eletrónico',
      copyThis: 'Copiar este texto',
      mailNote: 'O seu correio eletrónico abre-se com este texto, que pode alterar. Nada é enviado sem a sua intervenção.',
      gridNote: function (n, extra) { return 'A grelha completa retoma as suas ' + n + ' respostas e acrescenta ' + extra + ' perguntas, repartidas por seis dimensões que percorre pela ordem que escolher (cerca de 10 minutos).'; },
      print: 'Imprimir ou guardar em PDF',
      copyRes: 'Copiar o resultado',
      review: 'Rever as minhas respostas por dimensão',
      wipe: 'Apagar as minhas respostas',
      detail: 'O detalhe das suas respostas',
      next: 'O que a Actalan pode fazer a seguir',
      expertise: 'A especialidade Actalan associada: ',
      fiches: 'Para o calendário e as fontes oficiais: ',
      sumHead: function (court, grid, n) { return 'Diagnóstico Actalan: ' + court + ' (' + (grid ? 'grelha completa' : 'rápido') + ', ' + n + ' perguntas)'; },
      sumDate: 'Data: ',
      sumProfile: 'Perfil: ',
      sumFrom: 'De acordo com as minhas respostas: ',
      sumWhy: 'Porquê: ',
      sep: '; ',
      sumPrio: function (i, t, lab) { return 'Prioridade ' + i + ': ' + t + ' (' + lab + ')'; },
      sumAnswers: 'Respostas: ',
      sumLegend: '  (M controlado, P parcial, E em curso, R nada formalizado, ? não sei)',
      sumDims: 'Por dimensão: ',
      sumNa: 'não aplicável',
      sumOblig: 'Este resultado assenta apenas nas minhas respostas: nem auditoria, nem parecer jurídico, nem declaração de conformidade.',
      mailSubject: function (court) { return 'Diagnóstico ' + court + ': pedido de contacto'; },
      mailIntro: 'Bom dia,\n\nGostaria de falar com um sócio sobre este resultado.\n\n',
      mailContact: '\n\nOs meus contactos: \n',
      copied: 'Texto copiado'
    }
  }[lang];
  var LAB = T.LAB, DESC = T.DESC, PROF = T.PROF;
  var MAIL = 'serge.ribeiro@actalan.com';

  /* Première lettre en minuscule pour enchaîner après « … peut révéler : », sauf si le texte commence par un sigle (SI, IA, KYC…). */
  function minuscule(s) { return /^[A-ZÀ-Ý][A-Z0-9À-Ý]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }

  function applicable(q, flags) {
    if (!q.when) return true;
    return q.when.charAt(0) === '!' ? !flags[q.when.slice(1)] : !!flags[q.when];
  }
  function cond(expr, flags) { return expr.charAt(0) === '!' ? !flags[expr.slice(1)] : !!flags[expr]; }
  function pick(map, flags) { if (map) { for (var k in map) { if (cond(k, flags)) return map[k]; } } return null; }
  function qText(q, flags) { return pick(q.alt, flags) || q.q; }
  function num(code) { return parseInt(String(code).replace(/\D/g, ''), 10) || 0; }

  function flat(model) {
    var all = [];
    model.dims.forEach(function (d, di) { d.items.forEach(function (q) { all.push({ q: q, di: di }); }); });
    return all;
  }
  function expressSet(model) {
    return flat(model).filter(function (x) { return x.q.code && model.express.indexOf(x.q.code) >= 0; })
      .sort(function (a, b) { return num(a.q.code) - num(b.q.code); });
  }

  /* Notation : règles communes du document v4, section 1.3 */
  function score(model, ans, flags, mode) {
    var all = flat(model), set = mode === 'grille' ? all : expressSet(model);
    var app = set.filter(function (x) { return applicable(x.q, flags); });
    var n = app.length, s = 0, pts = 0, nR = 0, nE = 0, nU = 0, nM = 0, rows = [];
    app.forEach(function (x, i) {
      var a = ans[x.q.id]; if (!(a in SC)) a = 'U';
      if (a === 'U') nU++; else { s++; pts += SC[a]; if (a === 'R') nR++; if (a === 'E') nE++; if (a === 'M') nM++; }
      rows.push({ q: x.q, di: x.di, a: a, o: i });
    });
    var idx = s ? pts / (3 * s) : null;
    var minS = Math.ceil((mode === 'grille' ? 0.8 : 0.7) * n);
    var byCode = {}; all.forEach(function (x) { if (x.q.code) byCode[x.q.code] = x.q; });
    var crit = null;
    [model.crit, model.repli].some(function (c) { var q = c && byCode[c]; if (q && applicable(q, flags)) { crit = q; return true; } return false; });
    var ca = crit ? (ans[crit.id] in SC ? ans[crit.id] : 'U') : null;
    var maxR = Math.max(3, Math.ceil(0.2 * n)), maxE = Math.floor(s / 10), needM = Math.ceil(0.6 * s);
    var minM = Math.ceil((mode === 'grille' ? 0.9 : 0.85) * n);
    var prof, why = [], caps = [];
    if (crit && ca === 'R') { prof = 'F'; why.push('crit'); if (s < minS) why.push('partial'); }
    else if (s < minS) { prof = 'V'; why.push('min'); }
    else if (idx < 0.40) { prof = 'F'; why.push('idx'); }
    else if (nR >= maxR) { prof = 'F'; why.push('nR'); }
    else if (idx >= 0.80 && nR === 0 && nE <= maxE && nM >= needM && !(crit && ca === 'U') && s >= minM) { prof = 'M'; if (nU) why.push('someU'); }
    else {
      prof = 'S';
      if (idx >= 0.80) { if (nR) caps.push('R'); if (nE > maxE) caps.push('E'); if (nM < needM) caps.push('M'); if (crit && ca === 'U') caps.push('critU'); if (s < minM) caps.push('U'); }
    }
    var isX = function (q) { return q.code && model.express.indexOf(q.code) >= 0 ? 0 : 1; };
    var weak = rows.filter(function (r) { return r.a !== 'U' && r.a !== 'M'; }).sort(function (a, b) {
      return SC[a.a] - SC[b.a] || (crit && a.q === crit ? -1 : 0) - (crit && b.q === crit ? -1 : 0) || isX(a.q) - isX(b.q) || a.o - b.o;
    });
    var dims = model.dims.map(function (d, di) {
      var p = 0, c = 0; rows.forEach(function (r) { if (r.di === di && r.a !== 'U') { p += SC[r.a]; c++; } });
      return { t: d.t, v: c ? Math.round(100 * p / (3 * c)) : null, n: rows.filter(function (r) { return r.di === di; }).length };
    });
    var alerts = (model.alertes || []).filter(function (al) {
      var q = byCode[al.code]; if (!q || !applicable(q, flags)) return false; var a = ans[q.id]; return a === 'R' || a === 'E';
    });
    return { mode: mode, n: n, s: s, nR: nR, nE: nE, nU: nU, nM: nM, idx: idx, minS: minS, minM: minM, prof: prof, why: why, caps: caps, crit: crit, critAns: ca,
      critIsRepli: !!(crit && crit.code !== model.crit),
      rows: rows, weak: weak, unknown: rows.filter(function (r) { return r.a === 'U'; }), dims: dims, alerts: alerts };
  }

  window.ActalanDiag = { score: score, applicable: applicable };

  /* ───────── Page d'accueil des diagnostics : filtre par secteur ───────── */
  var chips = document.querySelectorAll('.dg-fchip');
  if (chips.length) {
    Array.prototype.forEach.call(chips, function (c) {
      c.addEventListener('click', function () {
        var f = c.getAttribute('data-f');
        Array.prototype.forEach.call(chips, function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
        var shown = 0;
        Array.prototype.forEach.call(document.querySelectorAll('.dg-tile[data-s]'), function (t) {
          var ok = f === '*' || t.getAttribute('data-s').split('|').indexOf(f) >= 0;
          t.hidden = !ok; if (ok) shown++;
        });
        var cnt = document.getElementById('dg-count'); if (cnt) cnt.textContent = T.count(shown);
      });
    });
  }

  var wipeAll = document.querySelector('[data-dg-wipeall]');
  if (wipeAll) wipeAll.addEventListener('click', function () {
    try { var ks = []; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('actalan-diag-') === 0) ks.push(k); } ks.forEach(function (k) { localStorage.removeItem(k); }); } catch (e) { }
    wipeAll.textContent = T.wiped; wipeAll.disabled = true;
  });

  var dataEl = document.getElementById('dg-data'), card = document.getElementById('dg-card');
  if (!dataEl || !card) return;
  var M = JSON.parse(dataEl.textContent), KEY = 'actalan-diag-' + M.slug, VER = M.v;
  var st = fresh(), saved = null;

  function fresh() { return { phase: 'intro', fc: [], qi: 0, ans: {} }; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ v: VER, st: st })); } catch (e) { } }
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && o.v === VER && o.st && o.st.phase && o.st.phase !== 'intro') return o.st; } catch (e) { } return null; }
  function wipe() { try { localStorage.removeItem(KEY); } catch (e) { } }

  /* drapeaux, notes et informations déduits des réponses au filtre */
  function ctx() {
    var flags = {}, notes = [], info = [], exit = null;
    st.fc.forEach(function (ci, i) {
      var f = M.filtre[i], o = f && f.opts[ci]; if (!o) return;
      if (o.set) flags[o.set] = true;
      if (o.note && notes.indexOf(o.note) < 0) notes.push(o.note);
      if (o.exit) exit = o.exit;
      if (f.info) info.push(T.info(f.info, o.l));
    });
    return { flags: flags, notes: notes, info: info, exit: exit };
  }
  function qlist(kind) {
    var c = ctx();
    if (kind === 'grille') return flat(M).filter(function (x) { return applicable(x.q, c.flags); });
    return expressSet(M).filter(function (x) { return applicable(x.q, c.flags); }).map(function (x) { return { q: x.q, di: -1 }; });
  }
  function queue() { return qlist(st.phase === 'grille' ? 'grille' : 'express'); }
  function firstOpen(Q, from) {
    for (var k = 0; k < Q.length; k++) { var i = (from + k) % Q.length; if (!(Q[i].q.id in st.ans)) return i; }
    return -1;
  }
  function conclusion(prof, c) { var a = pick(M.conclAlt, c.flags); return (a && a[prof]) || M.concl[prof]; }

  function lv(k) { var n = { M: 4, P: 3, E: 2, R: 1 }[k] || 0, h = ''; for (var i = 1; i <= 4; i++) h += '<i' + (i <= n ? ' class="on"' : '') + '></i>'; return '<span class="dg-lv" aria-hidden="true">' + h + '</span>'; }
  function chip(a) { return '<span class="dg-chip ' + a + '">' + LAB[a] + '</span>'; }
  function head(step, total, label) {
    var pct = Math.round(100 * step / total);
    return '<div class="dg-top"><div class="dg-step"><span>' + esc(label) + '</span><span>' + step + ' / ' + total + '</span></div>' +
      '<div class="dg-prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + step + '"><i style="width:' + pct + '%"></i></div></div>';
  }

  function vIntro() {
    var h = '<div class="dg-intro"><h2 class="dg-q" tabindex="-1">' + T.introTitle + '</h2>' +
      '<p class="dg-p">' + T.introText + '</p>' +
      '<ul class="dg-ticks"><li>' + T.tick1 + '</li><li>' + T.tick2 + '</li><li>' + T.tick3 + '</li></ul>';
    h += '<div class="dg-actions">';
    if (saved) h += '<button type="button" class="dg-btn" data-act="resume">' + T.resume + ' <span aria-hidden="true">→</span></button><button type="button" class="dg-btn line" data-act="start">' + T.restart + '</button>';
    else h += '<button type="button" class="dg-btn" data-act="start">' + T.start + ' <span aria-hidden="true">→</span></button>';
    h += '</div>';
    if (saved) h += '<div class="dg-actions sub"><button type="button" class="dg-btn txt" data-act="wipe">' + T.wipeSaved + '</button></div>';
    return h + '</div>';
  }
  function vFilter() {
    var i = st.fc.length, f = M.filtre[i];
    var h = head(i + 1, M.filtre.length, T.beforeStart) + '<h2 class="dg-q" tabindex="-1">' + esc(f.q) + '</h2><div class="dg-opts">';
    f.opts.forEach(function (o, k) { h += '<button type="button" class="dg-opt" data-act="f" data-k="' + k + '"><span class="dg-ob"><b>' + esc(o.l) + '</b></span></button>'; });
    return h + '</div><div class="dg-nav"><button type="button" class="dg-btn txt" data-act="back">' + T.back + '</button></div>';
  }
  function vQuestion() {
    var Q = queue(), x = Q[st.qi], c = ctx(), q = x.q, cur = st.ans[q.id], grid = st.phase === 'grille';
    var label = grid ? T.dimLabel(x.di + 1, M.dims[x.di].t) : T.express;
    var scale = pick(q.echelle, c.flags) || DESC, custom = scale !== DESC;
    var h = head(st.qi + 1, Q.length, label) + '<h2 class="dg-q" tabindex="-1">' + esc(qText(q, c.flags)) + '</h2><div class="dg-opts">';
    ['M', 'P', 'E', 'R'].forEach(function (k, i) {
      h += '<button type="button" class="dg-opt" data-act="a" data-k="' + k + '" aria-pressed="' + (cur === k) + '">' + lv(k) +
        '<span class="dg-ob"><b>' + (custom ? esc(scale[k]) : LAB[k]) + '</b>' + (custom ? '' : '<span class="d">' + DESC[k] + '</span>') + '</span><kbd>' + (i + 1) + '</kbd></button>';
    });
    h += '<button type="button" class="dg-opt q" data-act="a" data-k="U" aria-pressed="' + (cur === 'U') + '"><span class="dg-lv u" aria-hidden="true">?</span><span class="dg-ob"><b>' + LAB.U + '</b></span><kbd>0</kbd></button></div>';
    h += '<div class="dg-nav"><button type="button" class="dg-btn txt" data-act="back">' + T.back + '</button>' +
      (grid ? '<button type="button" class="dg-btn txt" data-act="plan">' + T.planBtn + '</button>' : '<span class="dg-hint">' + T.hint + '</span>') + '</div>';
    return h;
  }
  /* sommaire de la grille : navigation par dimension */
  function vPlan() {
    var Q = qlist('grille'), tot = Q.length, done = Q.filter(function (x) { return x.q.id in st.ans; }).length;
    var h = head(done, tot, T.planHead) + '<h2 class="dg-q" tabindex="-1">' + T.planTitle + '</h2>' +
      '<p class="dg-p">' + T.planText + '</p><ul class="dg-plan">';
    M.dims.forEach(function (d, di) {
      var it = Q.filter(function (x) { return x.di === di; }), a = it.filter(function (x) { return x.q.id in st.ans; }).length;
      if (!it.length) { h += '<li><div class="dg-plan-b na"><span class="n">' + (di + 1) + '</span><span class="t">' + esc(d.t) + '</span><span class="s">' + T.na + '</span></div></li>'; return; }
      var s = a === 0 ? T.todo : (a < it.length ? T.outOf(a, it.length) : T.complete);
      h += '<li><button type="button" class="dg-plan-b' + (a === it.length ? ' ok' : '') + '" data-act="dim" data-k="' + di + '"><span class="n">' + (di + 1) + '</span><span class="t">' + esc(d.t) + '</span><span class="s">' + s + '</span><span class="a" aria-hidden="true">→</span></button></li>';
    });
    h += '</ul><div class="dg-actions">';
    if (done === tot) h += '<button type="button" class="dg-btn" data-act="resg">' + T.seeResult + ' <span aria-hidden="true">→</span></button>';
    else h += '<button type="button" class="dg-btn" data-act="next">' + T.cont + ' <span aria-hidden="true">→</span></button>';
    return h + '<button type="button" class="dg-btn txt" data-act="rese">' + T.backExpress + '</button></div>';
  }
  function vExit() {
    var c = ctx();
    var h = '<div class="dg-exit"><span class="dg-pill V">' + T.outScope + '</span><h2 class="dg-res-h" tabindex="-1">' + T.exitTitle + '</h2><p class="dg-p">' + esc(c.exit) + '</p>';
    if (M.fiches.length) h += '<p class="dg-p">' + T.exitFiches + M.fiches.map(function (f) { return '<a href="' + f.href + '">' + esc(f.t) + '</a>'; }).join(' · ') + '.</p>';
    return h + '<div class="dg-actions"><a class="dg-btn" href="' + T.hub + '">' + T.otherDiags + ' <span aria-hidden="true">→</span></a><button type="button" class="dg-btn line" data-act="start">' + T.restart + '</button></div></div>';
  }

  function whyText(r) {
    var t = [];
    if (r.why.indexOf('crit') >= 0) t.push(T.whyCrit);
    if (r.why.indexOf('partial') >= 0) t.push(T.whyPartial(r.s, r.n));
    if (r.why.indexOf('min') >= 0) t.push(T.whyMin(r.s, r.n, r.minS));
    if (r.why.indexOf('idx') >= 0) t.push(T.whyIdx);
    if (r.why.indexOf('nR') >= 0) t.push(T.whyNR(r.nR, r.n));
    if (r.prof === 'M') t.push(T.whyM);
    if (r.why.indexOf('someU') >= 0) t.push(T.whySomeU(r.nU));
    if (r.prof === 'S') {
      if (r.caps.length) {
        var m = []; if (r.caps.indexOf('R') >= 0) m.push(T.capR); if (r.caps.indexOf('E') >= 0) m.push(T.capE); if (r.caps.indexOf('M') >= 0) m.push(T.capM);
        if (r.caps.indexOf('critU') >= 0) m.push(T.capCritU); if (r.caps.indexOf('U') >= 0) m.push(T.capU(r.nU, r.n));
        t.push(T.whyCaps(m));
      } else t.push(T.whyS);
    }
    return t.join(' ');
  }
  function vigil(row, c, full, num) {
    var q = row.q, h = '<li><div class="dg-vg">' + (num ? '<span class="dg-n">' + num + '</span>' : '') + chip(row.a) + '<div><p class="dg-vq">' + esc(qText(q, c.flags)) + '</p>';
    if (full && q.rev) h += '<p class="dg-vr"><b>' + T.reveal + '</b> ' + esc(minuscule(q.rev)) + '.</p>';
    if (full && q.reco) h += '<p class="dg-vr"><b>' + T.piste + '</b> ' + esc(q.reco) + '</p>';
    return h + '</div></div></li>';
  }
  function result() { var c = ctx(), mode = st.phase === 'resG' ? 'grille' : 'express'; return { c: c, r: score(M, st.ans, c.flags, mode) }; }
  function vResult() {
    var o = result(), c = o.c, r = o.r, mode = r.mode, h = '', etq = pick(M.etiquette, c.flags), critTxt = r.critIsRepli && M.repliTxt ? M.repliTxt : M.critTxt;
    h += '<div class="dg-res"><div class="dg-print-h">' + T.printHead(esc(M.court), new Date().toLocaleDateString(T.locale)) + '</div>';
    h += '<div class="dg-step"><span>' + T.resHead(mode === 'grille', r.n) + '</span></div>';
    h += '<div class="dg-pills"><span class="dg-pill ' + r.prof + '"><i></i>' + T.profile + PROF[r.prof] + '</span>' + (etq ? '<span class="dg-etq">' + esc(etq) + '</span>' : '') + '</div>';
    h += '<h2 class="dg-res-h" tabindex="-1"><span class="dg-dapres">' + T.fromAnswers + '</span> ' + esc(conclusion(r.prof, c)) + '</h2>';
    h += '<div class="dg-strip' + (r.prof === 'V' ? ' off' : '') + '" aria-hidden="true">' + ['F', 'S', 'M'].map(function (k) { return '<span class="' + k + (r.prof === k ? ' on' : '') + '">' + PROF[k] + '</span>'; }).join('') + '</div>';
    h += '<p class="dg-p dg-why"><b>' + T.whyTitle + '</b> ' + esc(whyText(r)) + '</p>';
    c.notes.forEach(function (n) { h += '<div class="dg-box info"><p>' + esc(n) + '</p></div>'; });
    var merged = !!(r.crit && r.critAns === 'R' && r.weak.length && r.weak[0].q === r.crit);
    if (r.crit && r.critAns === 'R') {
      h += '<div class="dg-box alert"><h3 class="dg-h3">' + T.critAlert + (merged ? T.prio1 : '') + '</h3><p class="dg-vq">' + esc(qText(r.crit, c.flags)) + '</p><p>' + esc(critTxt) + '</p>';
      if (merged && r.crit.reco) h += '<p><b>' + T.piste + '</b> ' + esc(r.crit.reco) + '</p>';
      h += '</div>';
    } else if (r.crit && r.critAns === 'U') h += '<div class="dg-box warn"><h3 class="dg-h3">' + T.critU + '</h3><p class="dg-vq">' + esc(qText(r.crit, c.flags)) + '</p><p>' + esc(critTxt) + T.critUEnd + '</p></div>';
    r.alerts.forEach(function (al) { h += '<div class="dg-box warn"><h3 class="dg-h3">' + T.extraAlert + '</h3><p>' + esc(al.t) + '</p></div>'; });
    if (mode === 'grille') {
      h += '<div class="dg-sec"><h3 class="dg-h3">' + T.dimsTitle + ' <small>' + T.dimsSmall + '</small></h3><div class="dg-dims">';
      r.dims.forEach(function (d) {
        if (!d.n) h += '<div class="dg-dim na"><span>' + esc(d.t) + '</span><b>' + T.na + '</b></div>';
        else h += '<div class="dg-dim"><span>' + esc(d.t) + '</span><b>' + (d.v === null ? '—' : d.v) + '</b><div class="dg-bar"><i style="width:' + (d.v || 0) + '%"></i></div></div>';
      });
      h += '</div></div>';
    }
    var first = merged ? 1 : 0, pr = r.weak.slice(first, 3), rest = r.weak.slice(3, 3 + (mode === 'grille' ? 4 : 3));
    if (pr.length) {
      var ttl = T.prioTitle(merged, pr.length);
      h += '<div class="dg-sec"><h3 class="dg-h3">' + ttl + '</h3><ul class="dg-list prio">' + pr.map(function (w, i) { return vigil(w, c, true, i + 1 + first); }).join('') + '</ul></div>';
    } else if (!r.weak.length && r.prof === 'M') h += '<div class="dg-box"><p>' + T.noWeak + '</p></div>';
    if (rest.length) h += '<div class="dg-sec"><h3 class="dg-h3">' + T.otherWeak + '</h3><ul class="dg-list">' + rest.map(function (w) { return vigil(w, c, false); }).join('') + '</ul></div>';
    if (r.unknown.length) h += '<div class="dg-sec"><h3 class="dg-h3">' + T.unknownTitle + ' <small>' + T.unknownSmall + '</small></h3><ul class="dg-list">' + r.unknown.slice(0, 8).map(function (w) { return vigil(w, c, false); }).join('') + '</ul>' + (r.unknown.length > 8 ? '<p class="dg-small">' + T.more(r.unknown.length - 8) + '</p>' : '') + '</div>';
    if (M.actions && M.actions[r.prof]) h += '<div class="dg-sec"><h3 class="dg-h3">' + T.actions + '</h3><ul class="dg-bul">' + M.actions[r.prof].map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="dg-box"><h3 class="dg-h3">' + T.limitsTitle + '</h3><p>' + esc(M.limites) + '</p><p class="dg-oblig">' + T.oblig + '</p></div>';
    h += '<div class="dg-actions">';
    if (mode === 'express') h += '<button type="button" class="dg-btn" data-act="grille">' + T.deepen + ' <span aria-hidden="true">→</span></button>';
    h += '<button type="button" class="dg-btn dark" data-act="mail" aria-expanded="false" aria-controls="dg-mail">' + T.talk + '</button></div>';
    h += '<div class="dg-mail" id="dg-mail" hidden><h3 class="dg-h3">' + T.shared + '</h3><pre>' + esc(summary(r, c, true)) + '</pre>' +
      '<div class="dg-actions"><a class="dg-btn dark" data-act="mailgo" href="' + mailto(r, c) + '">' + T.openMail + '</a><button type="button" class="dg-btn txt" data-act="copymail">' + T.copyThis + '</button></div>' +
      '<p class="dg-small">' + T.mailNote + '</p></div>';
    if (mode === 'express') h += '<p class="dg-small">' + T.gridNote(r.n, qlist('grille').length - r.n) + '</p>';
    h += '<div class="dg-actions sub"><button type="button" class="dg-btn txt" data-act="print">' + T.print + '</button><button type="button" class="dg-btn txt" data-act="copy">' + T.copyRes + '</button>' +
      (mode === 'grille' ? '<button type="button" class="dg-btn txt" data-act="plan">' + T.review + '</button>' : '') +
      '<button type="button" class="dg-btn txt" data-act="restart">' + T.restart + '</button><button type="button" class="dg-btn txt" data-act="wipe">' + T.wipe + '</button></div>';
    h += '<details class="dg-det"><summary>' + T.detail + '</summary>';
    var lastD = -2;
    r.rows.forEach(function (w) {
      if (mode === 'grille' && w.di !== lastD) { if (lastD !== -2) h += '</ul>'; h += '<h4>' + esc(M.dims[w.di].t) + '</h4><ul class="dg-list">'; lastD = w.di; }
      else if (lastD === -2) { h += '<ul class="dg-list">'; lastD = -1; }
      h += vigil(w, c, false);
    });
    h += '</ul></details>';
    if (M.missions.length || M.expertise) {
      h += '<div class="dg-sec"><h3 class="dg-h3">' + T.next + '</h3>';
      if (M.missions.length) h += '<ul class="dg-tags">' + M.missions.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul>';
      if (M.expertise) h += '<p class="dg-small">' + T.expertise + '<a href="' + M.expertise.href + '">' + esc(M.expertise.t) + '</a>.</p>';
      h += '</div>';
    }
    if (M.fiches.length) h += '<p class="dg-small">' + T.fiches + M.fiches.map(function (f) { return '<a href="' + f.href + '">' + esc(f.t) + '</a>'; }).join(' · ') + '.</p>';
    return h + '</div>';
  }
  function summary(r, c, court) {
    var etq = pick(M.etiquette, c.flags);
    var L = [T.sumHead(M.court, r.mode === 'grille', r.n), T.sumDate + new Date().toLocaleDateString(T.locale),
      T.sumProfile + PROF[r.prof] + (etq ? ' (' + etq + ')' : '')];
    if (!court) L.push(T.sumFrom + conclusion(r.prof, c), T.sumWhy + whyText(r));
    if (c.info.length) L.push(c.info.join(T.sep));
    r.weak.slice(0, 3).forEach(function (w, i) { L.push(T.sumPrio(i + 1, qText(w.q, c.flags), LAB[w.a])); });
    L.push(T.sumAnswers + r.rows.map(function (w) { return (w.q.code || w.q.id.replace('q', '')) + '=' + (w.a === 'U' ? '?' : w.a); }).join(' ') + (court ? '' : T.sumLegend));
    if (r.mode === 'grille') L.push(T.sumDims + r.dims.map(function (d, i) { return (court ? 'D' + (i + 1) : d.t) + ' ' + (!d.n ? T.sumNa : (d.v === null ? '—' : d.v)); }).join(T.sep));
    if (!court) L.push(T.sumOblig);
    return L.join('\n').replace(/ /g, ' ');
  }
  function mailto(r, c) {
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent(T.mailSubject(M.court)) +
      '&body=' + encodeURIComponent(T.mailIntro + summary(r, c, true) + T.mailContact);
  }

  function render(focus) {
    var h;
    if (st.phase === 'intro') h = vIntro();
    else if (st.phase === 'filtre') h = vFilter();
    else if (st.phase === 'exit') h = vExit();
    else if (st.phase === 'plan') h = vPlan();
    else if (st.phase === 'express' || st.phase === 'grille') h = vQuestion();
    else h = vResult();
    card.innerHTML = h;
    card.setAttribute('data-phase', st.phase);
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
    if (focus) {
      var t = card.querySelector('[tabindex="-1"]'); if (t) { try { t.focus({ preventScroll: true }); } catch (e) { t.focus(); } }
      var rc = card.getBoundingClientRect();
      if (rc.top < 0 || rc.top > window.innerHeight * 0.55) window.scrollTo({ top: window.pageYOffset + rc.top - 14, behavior: 'auto' });
    }
    if (st.phase !== 'intro') save();
  }
  function afterFilter() {
    var c = ctx();
    if (c.exit) { st.phase = 'exit'; return; }
    if (st.fc.length >= M.filtre.length) { st.phase = 'express'; st.qi = 0; } else st.phase = 'filtre';
  }
  function goBack() {
    if (st.phase === 'filtre') { if (st.fc.length) st.fc.pop(); else st.phase = 'intro'; }
    else if (st.phase === 'express') { if (st.qi > 0) st.qi--; else { st.fc.pop(); st.phase = M.filtre.length ? 'filtre' : 'intro'; } }
    else if (st.phase === 'grille') { if (st.qi > 0) st.qi--; else st.phase = 'plan'; }
    render(true);
  }
  function openGrid(from) {
    var Q = qlist('grille'), i = firstOpen(Q, from || 0);
    if (i < 0) st.phase = 'plan'; else { st.phase = 'grille'; st.qi = i; }
  }
  function answer(k) {
    var Q = queue(), q = Q[st.qi].q, grid = st.phase === 'grille'; st.ans[q.id] = k;
    var b = card.querySelectorAll('.dg-opt'); Array.prototype.forEach.call(b, function (o) { o.setAttribute('aria-pressed', o.getAttribute('data-k') === k ? 'true' : 'false'); o.disabled = true; });
    save();
    setTimeout(function () {
      if (grid) { var i = firstOpen(Q, st.qi + 1); if (i < 0) st.phase = 'resG'; else st.qi = i; }
      else if (st.qi + 1 < Q.length) st.qi++; else st.phase = 'resE';
      render(true);
    }, 230);
  }
  function copyText(txt, el, label) {
    var done = function () { el.textContent = T.copied; setTimeout(function () { el.textContent = label; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { fallbackCopy(txt); done(); }); else { fallbackCopy(txt); done(); }
  }
  card.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null; if (!el || el.disabled) return;
    var act = el.getAttribute('data-act'), o;
    if (act === 'start' || act === 'restart' || act === 'wipe') { wipe(); saved = null; st = fresh(); if (act === 'start') { st.phase = M.filtre.length ? 'filtre' : 'express'; } render(true); }
    else if (act === 'resume') { st = saved; saved = null; render(true); }
    else if (act === 'back') goBack();
    else if (act === 'f') { st.fc.push(parseInt(el.getAttribute('data-k'), 10)); afterFilter(); render(true); }
    else if (act === 'a') answer(el.getAttribute('data-k'));
    else if (act === 'grille' || act === 'next') { openGrid(0); render(true); }
    else if (act === 'plan') { st.phase = 'plan'; render(true); }
    else if (act === 'rese') { st.phase = 'resE'; render(true); }
    else if (act === 'resg') { st.phase = 'resG'; render(true); }
    else if (act === 'dim') {
      var di = parseInt(el.getAttribute('data-k'), 10), Q = qlist('grille'), firstI = -1, openI = -1;
      Q.forEach(function (x, i) { if (x.di === di) { if (firstI < 0) firstI = i; if (openI < 0 && !(x.q.id in st.ans)) openI = i; } });
      st.phase = 'grille'; st.qi = openI >= 0 ? openI : firstI; render(true);
    }
    else if (act === 'print') { var d = card.querySelector('.dg-det'); if (d) d.open = true; window.print(); }
    else if (act === 'copy') { o = result(); copyText(summary(o.r, o.c), el, T.copyRes); }
    else if (act === 'copymail') { o = result(); copyText(summary(o.r, o.c, true), el, T.copyThis); }
    else if (act === 'mail') {
      var pnl = document.getElementById('dg-mail'), open = pnl.hidden; pnl.hidden = !open; el.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { var rc = pnl.getBoundingClientRect(); if (rc.bottom > window.innerHeight) window.scrollTo({ top: window.pageYOffset + rc.top - 90, behavior: 'smooth' }); }
    }
  });
  function fallbackCopy(t) { var a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) { } document.body.removeChild(a); }
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (st.phase !== 'express' && st.phase !== 'grille') return;
    var tg = e.target && e.target.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA') return;
    var map = { '1': 'M', '2': 'P', '3': 'E', '4': 'R', '0': 'U' }, k = map[e.key];
    if (k) { var b = card.querySelector('.dg-opt[data-k="' + k + '"]'); if (b && !b.disabled) { e.preventDefault(); answer(k); } }
  });
  window.addEventListener('beforeprint', function () { var d = card.querySelector('.dg-det'); if (d) d.open = true; });

  saved = load();
  render(false);
  var go = document.querySelector('[data-dg-go]');
  if (go) go.addEventListener('click', function (e) {
    e.preventDefault();
    if (st.phase === 'intro') { if (saved) { st = saved; saved = null; } else { st = fresh(); st.phase = M.filtre.length ? 'filtre' : 'express'; } }
    render(false);
    var rc = card.getBoundingClientRect(); window.scrollTo({ top: window.pageYOffset + rc.top - 14, behavior: 'smooth' });
    var t = card.querySelector('[tabindex="-1"]'); if (t) { try { t.focus({ preventScroll: true }); } catch (x) { } }
  });
})();
