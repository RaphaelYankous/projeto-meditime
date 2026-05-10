# Plano de Testes de Usabilidade - MediTime

Os testes de usabilidade para o **MediTime** avaliam a qualidade da interface com foco especial em acessibilidade e facilidade de uso para idosos. Dada a natureza crítica da aplicação (gerenciamento de medicamentos), os testes priorizam clareza, eficiência e proteção contra erros do usuário.

---

## 1. Definição do(s) Objetivo(s)

O MediTime é uma aplicação de gestão de saúde voltada para idosos e seus cuidadores. Os objetivos dos testes de usabilidade são:

- ✅ **Verificar se idosos conseguem completar fluxos críticos** (cadastro, confirmação de medicamento, registrar futura consulta) **em menos de 5 minutos, com máximo 2 tentativas**.

- ✅ **Identificar barreiras de acessibilidade** para usuários com visão cansada, tremores motores ou baixa familiaridade tecnológica.

- ✅ **Validar a eficácia do sistema de alarmes e notificações** na confirmação de medicamentos em tempo hábil.

- ✅ **Avaliar a compreensão de ícones e elementos visuais** (🩺 médico, 💊 medicamento, 📍 localização, etc).

- ✅ **Validar a clareza de mensagens de erro e feedback** (campos obrigatórios, validação de e-mail, senhas diferentes, etc).

- ✅ **Coletar feedback sobre satisfação e confiança** ao utilizar a aplicação para gerenciar saúde pessoal.

---

## 2. Seleção dos Participantes (Personas)

Os participantes dos testes devem representar os perfis reais da aplicação, incluindo idosos independentes, idosos assistidos, familiares responsáveis e cuidadores profissionais.

### Distribuição Recomendada de Participantes

| Persona | Perfil | Qtd | Objetivos do Teste |
|---------|--------|-----|-------------------|
| **José Ribeiro** | Idoso independente, 78 anos, cultivo, baixa memória recente | 3-4 | Avaliar se fluxos críticos funcionam com clareza; testar compreensão de ícones; validar tamanho de botões e contraste |
| **Dirce Lopes** | Idosa com Parkinson, 68 anos, tremores, baixa acuidade visual | 2-3 | Validar acessibilidade (alto contraste, fontes legíveis); testar tolerância a tremores em cliques; avaliar feedback auditivo |
| **Alice Silva** | Familiar tech-savvy, 46 anos, monitorando idoso à distância | 2-3 | Validar fluxo de notificações; testar busca de cuidadores; avaliar relatórios e histórico |
| **Marcos Vinícius** | Cuidador profissional, 31 anos, exigente com rastreabilidade | 2 | Validar registro de sinais vitais; testar interface para anotações; avaliar clareza de status do paciente |
| **Lucas Marques** | Familiar de apoio nativo digital, 20 anos | 1-2 | Testar acesso vinculado ao perfil do idoso; validar recebimento de alertas |

**Total: 10-15 participantes** (recomendado para cobertura abrangente)

### Critérios Específicos de Seleção

✅ **Faixa Etária e Demográfica:**
- Mínimo 60% dos participantes com 60+ anos
- Distribuição de gênero equilibrada
- Diferentes contextos socioeconômicos

✅ **Nível de Experiência Tecnológica:**
- Usuários iniciantes (usam básico: WhatsApp, chamadas)
- Usuários intermediários (navegam em apps, fazem compras online)
- Usuários avançados (realizam múltiplas tarefas simultaneamente)

✅ **Condições Especiais:**
- Participantes com visão cansada (com óculos prescritos)
- Participantes com tremores leves (se possível)
- Participantes com deficiência auditiva (para validar alertas visuais)
- Participantes com experiência prévia com apps de saúde

---

## 3. Cenários de Teste

Os cenários representam tarefas reais que os usuários executam no sistema MediTime, com foco nos **requisitos críticos (ALTA prioridade)** identificados no projeto. Foram definidos **SETE cenários** cobrindo fluxos essenciais e requisitos não-funcionais.

### **PRIORIZAÇÃO DE REQUISITOS TESTADOS**

| Quadrante | Requisitos | Cenários Associados |
|-----------|-----------|-------------------|
| **FAZER** (Críticos) | RF-001 a RF-006, RNF-001, RNF-003, RNF-005 | Cenários 1, 2, 6, 7 |
| **DECIDIR** (Importantes) | RF-007, RF-008, RF-011, RF-012, RF-013 | Cenários 3, 4, 5 |
| **DELEGAR/DELETE** (Secundários) | RF-009, RF-010, RF-014, RF-015, RF-016, RF-017 | Cenários 4, 5 |

---

### **CENÁRIO 1: Cadastro e Autenticação no Sistema**

**Requisitos:** RF-001, RNF-002 (LGPD), RNF-001 (Acessibilidade)

**Persona Alvo:** José Ribeiro, Dirce Lopes ; Alice Silva 

**Objetivo:** Avaliar a facilidade de criar uma conta e fazer login, considerando validação de formulários, clareza de mensagens de erro e conformidade com LGPD.

**Contexto:** Um idoso acessa o app pela primeira vez. Um familiar o ajuda. O app deve:
- Permitir seleção de perfil (Idoso, Cuidador, Familiar)
- Validar e-mail
- Validar senha
- Exigir confirmação de senha

**Tarefa(s) - Cadastro:**
1. Pressionar "Não tem conta? Criar agora" na tela de Login
2. Visualizar tela "Crie sua conta" 
3. Selecionar perfil: "Idoso", "Cuidador" ou "Familiar"
4. Preencher campo "Nome Completo"
5. Preencher campo "E-mail" 
6. Preencher campo "Senha" 
7. Preencher campo "Confirmar Senha" (deve ser igual à anterior)
8. Pressionar botão "Criar Conta"
9. Validar Alert: sucesso ou erro
10. Se sucesso, navegar para "LandingPage"

**Tarefa(s) - Login:**
1. Preencher campo "E-mail" com e-mail válido
2. Preencher campo "Senha"
3. Pressionar botão "Entrar" 
4. Validar mensagens de erro de validação

**Validações Específicas do Código:**
- ✅ E-mail vazio: Alert "Por favor, preencha todos os campos"
- ✅ E-mail inválido: Alert "E-mail inválido - Digite um e-mail no formato nome@exemplo.com"
- ✅ Senha < 6 caracteres: Alert "Senha curta - A senha deve ter pelo menos 6 caracteres"
- ✅ Senhas diferentes (cadastro): Alert "As senhas digitadas não são iguais"
- ✅ Login com credenciais incorretas: Alert "Falha no Login - E-mail ou senha incorretos"
- ✅ Login bem-sucedido: salva usuário no contexto 

**Critério(s) de Sucesso:**
- ✅ Cadastro completo em **< 4 minutos** (incluindo seleção de perfil, preenchimento e confirmação)
- ✅ **RadioButtons** de perfil são **claros** e bem espaçados 
- ✅ **Validação de E-mail:** Rejeita "joao@" ou "joao.com" 
- ✅ **Validação de Senha:** Rejeita senhas com < 6 caracteres; avisa se não correspondem
- ✅ Mensagens de erro em **Alert.alert()** são claras e compreensíveis
- ✅ Logo MediTime é exibido corretamente (não distorcido)
- ✅ Login bem-sucedido redireciona para home com usuário logado

**Métricas a Coletar:**
- Tempo total: cadastro + login
- Número de tentativas até validação bem-sucedida
- Erros de validação encontrados (qual campo falhou)
- Compreensão de RadioButton (escala 1-5: "Entendi qual perfil escolher")
- Facilidade em preencher formulário (escala 1-5)

---

### **CENÁRIO 2: Confirmação de Medicamento - Tarefa Crítica (RF-004, RF-003, RNF-001, RNF-005)**

**Contexto:** O app exibe uma tela ScrollView com o card de medicação. 

**Regra de Negócio Crítica:** O disparo automático do alarme para confirmar a medicação deve funcionar somente e automaticamente atrelado a um medicamento já cadastrado no sistema.

**Tarefa(s):**
1. Abrir app com usuário logado 
2. Navegar para "ConfirmacaoMedicamento" (via menu ou notificação)
3. Ler cabeçalho "Olá, João"
4. Visualizar card principal com próxima dose
5. Ler e compreender:
   - Tag "💊 PRÓXIMA DOSE" (significa que é a próxima a tomar?)
   - Horário "09:30" (consegue ler grande?)
   - Nome "Paracetamol" + dosagem "500mg" (consegue ler?)
   - Imagem do medicamento (reconhece a caixa/frasco?)
6. Pressionar botão "Confirmar Dose Agora" (uma única vez)
7. Receber feedback de sucesso (buscar verificação no código)
8. Visualizar próximo medicamento ou voltar à home

**Validações do Código Real:**
- ✅ Componente ScrollView permite rolagem (conteúdo não fica preso)
- ✅ Botão "Confirmar Dose Agora" usa `onPress={() => console.log('Dose confirmada')}`
  - Nota: Código atual apenas registra no console; não há confirmação visual real ainda
- ✅ Avatar/avatar do usuário é carregado (se houver integração com contexto)
- ✅ Imagem do medicamento (paracetamol.jpeg) deve estar em /assets/
- ✅ Validação de Agendamento Automático: O gatilho que dispara o alarme e a notificação push no celular verifica automaticamente a existência de uma medicação agendada para aquele horário. Se não houver, nada deve disparar.

**Critério(s) de Sucesso:**
- ✅ **Clareza do Horário:** Fonte, contraste (super-contraste), legível sem óculos
- ✅ **Reconhecimento de Medicamento:** 
  - Imagem exibe corretamente 
  - Nome medicamento em contraste 
  - Dosagem legível 
- ✅ **Botão "Confirmar Dose Agora":**
  - Tamanho fácil para dedos trêmulos
  - Cor azul bem contrastada 
  - Sem clickables adjacentes que causem cliques acidentais
- ✅ **Tag "PRÓXIMA DOSE":** Ícone 💊 é compreensível
- ✅ **Progresso Diário:** é claro 
- ✅ **Tempo de Ação:** Toque em "Confirmar" até feedback visual < 1 segundo
- ✅ **Feedback de Sucesso:** Deve haver mudança visual (color change, toast, ou modal) 
- ✅ **ScrollView Funciona:** Conteúdo não fica cortado em diferentes tamanhos de tela
- ✅ **Precisão Sistêmica do Alarme:** O dispositivo do usuário emite aviso sonoro/visual automaticamente no horário correto.


**Métricas a Coletar:**
- Tempo entre abertura da tela e pressão do botão (segundos)
- Número de tentativas até confirmação bem-sucedida (meta: 1)
- **Clareza da imagem do medicamento** (escala 1-5: "Conseguiu reconhecer o medicamento?")
- **Compreensão da dosagem** (escala 1-5: "Entendeu a quantidade 500mg?")
- **Interpretação da tag "PRÓXIMA DOSE"** (escala 1-5: "Entendeu que era para tomar agora?")
- **Facilidade no toque do botão** (escala 1-5: "Conseguiu clicar sem errar?")
- **Satisfação com feedback** (escala 1-5: "Ficou claro que a dose foi confirmada?")

---

### **CENÁRIO 3: Acionamento de Botão de Pânico em Emergência (RF-006, RNF-005)**

**Requisitos:** RF-006 (Botão de pânico configurável)

**Persona Alvo:** José Ribeiro (idoso em situação de emergência), Alice Silva (familiar que recebe alerta)

**Objetivo:** Validar se o botão de pânico funciona rapidamente em situações críticas (queda, mal-estar, síncope) e notifica rede de apoio em **< 1 minuto**.

**Contexto:** Um idoso sofre queda ou mal-estar. Com tremores ou confusão, precisa acionar emergência rapidamente. A interface deve permitir localização fácil do botão (grande, destaque visual) e notificar familiares/cuidadores imediatamente.

**Tarefa(s):**
1. Localizar botão de pânico na tela (deve estar visível ou acessível em 2 cliques máximo)
2. Pressionar botão de pânico
3. Visualizar modal/tela de confirmação: "Chamando ajuda..." ou similar
4. Validar que alerta foi disparado para rede de apoio (contatos configurados)
5. Familiar/cuidador recebe notificação push (time-stamp e detalhes)
6. Familiar consegue visualizar localização do idoso ou dados do alerta

**Critério(s) de Sucesso:**
- ✅ **Localização:** Botão de pânico acessível em **< 5 segundos**
- ✅ **Visual:** Contraste ultra-alto 
- ✅ **Confirmação:** Modal exibida em **< 2 segundos**
- ✅ **Notificação:** Familiar recebe alerta em **< 1 minuto** (RNF-005)
- ✅ **Confiança:** Usuário vê confirmação "Rede de apoio acionada"
- ✅ **Dados:** Alerta inclui timestamp, localização (se disponível), e tipo de emergência

**Métricas:**
- Tempo para localizar botão
- Tempo de resposta (alarme disparado → familiar notificado)
- Clareza da confirmação (escala 1-5)
- Confiança ao usar em emergência (escala 1-5)

---

### **CENÁRIO 4: Visualização de Sinais Vitais e Histórico de Medicação (RF-007, RF-012)**

**Requisitos:** RF-007 (Histórico + sinais vitais), RF-012 (Comentários diários)

**Persona Alvo:** Alice Silva (familiar monitorando), Marcos Vinícius (cuidador documentando)

**Objetivo:** Avaliar se o histórico e sinais vitais são claros, permitindo familiares e profissionais monitorarem a saúde do idoso e criarem relatórios para médicos.

**Contexto:** Um familiar/cuidador precisa revisar histórico de medicação (confirmadas/omitidas) e sinais vitais (pressão arterial, glicemia) registrados. Interface deve exibir dados cronologicamente e permitir adicionar comentários sobre status do dia.

**Tarefa(s):**
1. Navegar até "Histórico de Saúde" ou "Sinais Vitais"
2. Visualizar tabela/gráfico com:
   - Datas e horários
   - Medicamentos confirmados ou omitidos
   - Pressão arterial e glicemia (se registrados)
   - Comentários diários
3. Filtrar por período (últimos 7 dias, mês, etc)
4. Registrar novo sinal vital (pressão/glicemia)
5. Adicionar comentário sobre status do dia
6. Visualizar gráficos/tendências (opcional)

**Critério(s) de Sucesso:**
- ✅ **Clareza:** Histórico exibe cronologia clara (datas, horários, medicamentos, status)
- ✅ **Legibilidade:** Símbolos são compreensíveis
- ✅ **Acessibilidade:** Tabela/gráfico é legível
- ✅ **Funcionalidade:** Filtros funcionam (períodos diferentes)
- ✅ **Formulário:** Campos para pressão e glicemia são claros
- ✅ **Comentários:** Campo de texto permite anotações sem caracteres de escape

**Métricas:**
- Tempo para localizar informação específica
- Compreensão de símbolos/status (escala 1-5)
- Facilidade em registrar sinais vitais
- Utilidade percebida para monitoramento (escala 1-5)

---

### **CENÁRIO 5: Visualização de Minhas Consultas (RF-015, RNF-001)**

**Requisitos:** RF-015 (Registro de consultas), RNF-001 (Acessibilidade)

**Persona Alvo:** José Ribeiro (idoso), Alice Silva (familiar monitorando)

**Objetivo:** Avaliar clareza na exibição de consultas agendadas com diferenciação visual presencial vs online, ordenação cronológica e destaque para "HOJE".

**Contexto:** Tela com estrutura real:
- Hero Section: "Seu próximo cuidado médico"
- Dados hardcoded de 3 consultas (mapa de objetos):
  1. **HOJE | 14:30** - Dr. Ricardo Silva | Cardiologia Geral | 🏥 Hospital Santa Luzia, Bloco B | PRESENCIAL (**destacado**)
  2. **22 JAN | 09:00** - Dra. Helena Costa | Neurologia | 📹 Consulta Online (Telemedicina) | ONLINE
  3. **05 FEV | 16:15** - Dr. Marcos Viana | Oftalmologia | 📍 Centro Clínico Azure, Sala 402 | PRESENCIAL
- Cards renderizados com condicional `consulta.destaque` (true para HOJE)
  - Card com destaque usa `styles.cardDestaque` (cores/estilos diferentes)
  - Card normal usa `styles.cardNormal`
- Ícones emoji: 🏥 (presencial), 📹 (online), 📍 (local)
- Botão "➕ Agendar Nova Consulta" (navega para NovaConsulta)
- Card de suporte com imagem e link
- BottomNav com 3 tabs

**Tarefa(s):**
1. Navegar até "Minhas Consultas"
2. Ler hero section "Seu próximo cuidado médico"
3. Visualizar lista de consultas em cards
4. **Identificar consulta HOJE:**
   - Reconhecer diferença visual (destaque em cor diferente)
   - Ler data "HOJE"
   - Ler horário "14:30"
5. Visualizar dados de cada card:
   - Ícone especialidade (🏥)
   - Nome médico (ex: Dr. Ricardo Silva)
   - Especialidade (ex: Cardiologia Geral)
6. **Diferenciar presencial vs online:**
   - Consulta 1: 🏥 presencial → local é "Hospital Santa Luzia, Bloco B"
   - Consulta 2: 📹 online → local é "Consulta Online (Telemedicina)"
   - Consulta 3: 🏥 presencial → local é "Centro Clínico Azure, Sala 402"
7. Pressionar card (verificar se é expandível ou apenas informativo)
8. Pressionar "➕ Agendar Nova Consulta" e voltar

**Critério(s) de Sucesso:**
- ✅ **Acessibilidade:**
  - Nome médico com font ≥ 14px (legível)
  - Especialidade com font ≥ 12px (secundária mas clara)
  - Data e horário com font ≥ 14px (informação crítica, bem visível)
  - Local com font ≥ 12px
  - Cards com altura adequada (≥ 80px) para toque confortável
- ✅ **Destaque de "HOJE":**
  - **Visualmente diferente** do restante (cor diferente, por exemplo)
  - Label "HOJE" é **imediatamente reconhecível** (não confundir com data em formato texto)
  - Usuário consegue **localizar próxima consulta em < 5 segundos**
- ✅ **Diferenciação Presencial vs Online:**
  - Ícone 🏥 é claramente diferente de 📹
  - Usuário consegue **reconhecer o tipo de consulta** (pergunta: "Como você sabe se é presencial ou online?")
  - Endereço reflete tipo (online exibe "Telemedicina", presencial exibe endereço físico)
- ✅ **Clareza de Dados:**
  - Médico, especialidade, data, horário e local são **todos legíveis** sem necessidade de expansão
  - Cards não ficam "poluídos" (espacimento adequado entre elementos)
- ✅ **Navegação:**
  - Botão "Agendar Nova Consulta" é fácil de localizar e clicar
  - BottomNav funciona (consegue navegar para outras abas)

**Métricas a Coletar:**
- Tempo para **localizar** próxima consulta (HOJE)
- Clareza visual de presencial vs online (escala 1-5: "Conseguiu diferençar?")
- Compreensão de data/horário (escala 1-5: "Entendeu quando é a consulta?")
- **Legibilidade de informações** (escala 1-5: "Conseguiu ler todos os dados sem dificuldade?")
- Facilidade em entender ícones emoji (escala 1-5 por ícone: 🏥, 📹, 📍)
- Comportamento: usuário tentou expandir card ou apenas leu informações visíveis?


---

### **CENÁRIO 6: Agendamento de Consulta (RF-015, RNF-001)**

**Requisitos:** RF-015 (Registro de consultas), RNF-001 (Acessibilidade)

**Persona Alvo:** Alice Silva (familiar), José Ribeiro (idoso independente)

**Objetivo:** Avaliar usabilidade do fluxo de agendamento de consultas com foco em acessibilidade para idosos.

**Contexto:** Um familiar ou idoso precisa cadastrar nova consulta. Deve preencher médico/especialidade, data, horário e local. A consulta deve aparecer em "Minhas Consultas" diferenciando presencial de online.

**Tarefa(s):**
1. Navegar até "Nova Consulta"
2. Preencher "Médico ou Especialidade" (com sugestões ou lista)
3. Selecionar data via calendário
4. Selecionar horário disponível
5. Preencher "Localização" (endereço/hospital)
6. Selecionar tipo: "Presencial" ou "Online/Telemedicina"
7. Pressionar "Salvar Consulta"
8. Validar que consulta aparece em "Minhas Consultas"

**Critério(s) de Sucesso:**
- ✅ **Acessibilidade:**
  - Labels de campo com fonte ≥ 14px
  - Calendário com números legíveis
  - Ícones claros (🩺 médico, 📅 data, ⏰ hora, 📍 local)
- ✅ **Fluxo:** Completo em **< 3 minutos**
- ✅ **Calendário:** Fácil navegação (mês anterior/próximo com botões grandes)
- ✅ **Tipo de Consulta:** Diferenciação clara (🏥 Presencial vs 💻 Online)
- ✅ **Confirmação:** Mensagem visual de sucesso e consulta aparece em "Minhas Consultas"

**Métricas:**
- Tempo para agendar
- Facilidade de navegação no calendário (escala 1-5)
- Compreensão de tipo de consulta (escala 1-5)

---

### **CENÁRIO 7: Busca de Cuidador e Visualização de Perfil (RF-009, RF-010, RNF-001)**

**Requisitos:** RF-009 (Busca com filtros), RF-010 (Perfil profissional), RNF-001 (Acessibilidade)


**Persona Alvo:** Alice Silva (familiar procurando cuidador), Marcos Vinícius (cuidador com perfil)

**Objetivo:** Avaliar usabilidade da busca filtrada de cuidadores em tempo real e clareza de perfil profissional.

**Contexto:** Tela com estrutura real:
- Título: "Encontre um Cuidador"
- **Searchbar** (React Native Paper) com placeholder "Buscar por nome ou especialidade"
  - Filtra em tempo real enquanto digita
  - Ícone de pesquisa em azul 
- **FlatList** de cuidadores com cards:
  - Avatar.Image 
  - Nome 
  - Especialidade
  - Avaliação (⭐ escala 1-5)
  - Botão "Ver" 
- **Filtro dinâmico:** Busca por nome E especialidade
- **Mensagem vazia:** "Nenhum cuidador encontrado"

**Tarefa(s):**
1. Navegar até "Buscar Cuidador"
2. Visualizar lista inicial de 3 cuidadores em cards
3. Ler informações em cada card:
   - Avatar com foto (60px)
   - Nome da pessoa
   - Especialidade descrita
   - Avaliação em estrelas (⭐)
4. Pressionar Searchbar e digitar termo (ex: "enfermagem")
5. Observar filtragem em tempo real (usuário digita, lista atualiza simultaneamente)
6. Validar que apenas cards com "enfermagem" no nome OU especialidade aparecem
7. Limpar barra e digitar novo termo (ex: "Beatriz")
8. Validar filtro por nome
9. Pressionar botão "Ver" em um card
10. Visualizar modal/Alert com "Perfil: Ver perfil de [Nome]"

**Critério(s) de Sucesso:**
- ✅ **Acessibilidade:**
  - Nomes com font ≥ 14px
  - Especialidades e avaliação ≥ 12px
  - Avatares redondos 
  - Cards com altura ≥ 80px (toque confortável)
- ✅ **Busca em Tempo Real:**
  - Resultados retornam em **< 1 segundo** (RNF-006)
  - Filtro funciona por nome E especialidade 
- ✅ **Clareza de Cards:**
  - Avatar legível (foto não pixelada, arredondada)
  - Nome em destaque
  - Especialidade clara
  - Avaliação (⭐) entendível como escala 1-5
- ✅ **Interação:**
  - Barra de pesquisa é responsiva (usuário vê feedback ao digitar)
  - Botão "Ver" é clicável
  - Modal/Alert exibe informação clara ao clicar
- ✅ **Mensagem Vazia:** Exibe "Nenhum cuidador encontrado" se busca retorna zero resultados

**Métricas a Coletar:**
- Tempo para encontrar cuidador de interesse (segundos)
- Número de buscas realizadas antes de encontrar (ex: 1, 2, 3)
- **Clareza de informações no card** (escala 1-5: "Entendeu os dados do cuidador?")
- **Compreensão de avaliação ⭐** (escala 1-5: "Entendeu a nota de avaliação?")
- **Facilidade em comparar cuidadores** (escala 1-5: "Conseguiu comparar 2-3 cuidadores?")
- **Responsividade da busca** (percepção: rápida/média/lenta)

---

### **CENÁRIO 8: Recebimento do Alarme Automático "Avisar Consulta"

**Requisitos:** RF-015 (Registro de consultas), RNF-003 (Notificações/Alarmes), RNF-001 (Acessibilidade)

**Persona Alvo:** José Ribeiro (idoso independente), Dirce Lopes (idosa assistida)

**Objetivo:** Validar se o alarme de "Avisar Consulta" é disparado no dispositivo do usuário de forma totalmente automática, com informações legíveis, e garantir sistemicamente que o alerta só funcione quando houver uma consulta previamente agendada.

**Contexto:** O idoso tem uma consulta agendada (ex: para o dia de hoje). O sistema deve engatilhar um alerta visual e sonoro automático (ex: 2 horas antes ou no dia da consulta). A interface deve sobrepor a tela ou enviar uma push notification clara para o idoso.

**Tarefa(s):**

1. O testador garante que há uma consulta agendada no sistema para um horário próximo (ou simula o avanço do tempo no ambiente de teste).
2. Aguardar o disparo do alarme/notificação de "Avisar Consulta" no dispositivo.
3. Visualizar a tela de alerta disparada.
4. Ler as informações exibidas no alerta:Data e Horário da consulta. Nome do Médico / Especialidade. Local (ex: "Hospital Santa Luzia").
5. Pressionar o botão "Estou Ciente" (ou equivalente para silenciar/fechar o alarme).
6. Teste de Negativa: O testador exclui a consulta do sistema e aguarda o horário. Validar que nenhum alarme toca, provando que o gatilho é 100% dependente da existência do agendamento.

**Critério(s) de Sucesso:**

- ✅ Precisão Sistêmica: O alarme é disparado estrita e automaticamente com base nos agendamentos ativos. Não há alarmes falsos ou alarmes que tocam mesmo após a consulta ser cancelada.
- ✅ Acessibilidade Visual: O título do alerta. O nome do médico e o horário têm alto contraste e são facilmente legíveis.
- ✅ Acessibilidade Motora: O botão para silenciar o alarme é grande e fácil de tocar, sem exigir movimentos complexos de deslize (swipe) que possam ser difíceis para usuários com tremores.
- ✅ Compreensão: O idoso entende de imediato que se trata de um aviso de consulta médica, não confundindo com o alarme de tomar remédio.

**Métricas a Coletar:**
- Sucesso no disparo automático do alarme (Sim/Não).
- Sucesso no cancelamento automático do alarme quando a consulta não existe (Sim/Não).
- Tempo que o usuário leva para ler a tela e silenciar o aviso (segundos).
- Nível de clareza das informações da consulta no momento do susto do alarme (escala 1-5).
- Facilidade de clicar no botão para confirmar o aviso (escala 1-5).

### **CENÁRIO 9: Cadastrar Medicamento**

**Requisitos:** RF-002 (Cadastro de medicamentos), RNF-001 (Acessibilidade), RNF-003 (Modo Offline)

**Persona Alvo:** José Ribeiro (idoso), Alice Silva (familiar)

**Objetivo:** Validar o fluxo completo de cadastro de medicamento: nome, dosagem, frequência, imagem e persistência local.

**Contexto:** O usuário acessa a tela de cadastro para inserir um novo medicamento; a app deve validar campos obrigatórios e salvar localmente para disparos de alarme.

**Tarefa(s):**
1. Abrir menu e selecionar "Cadastrar Medicamento".
2. Preencher campo "Nome do Medicamento".
3. Preencher campo "Dosagem" (ex: 500 mg) e "Frequência" (ex: 2x ao dia).
4. Selecionar ou tirar foto do medicamento (se disponível).
5. Pressionar botão "Salvar".
6. Navegar para lista de medicamentos e confirmar presença do novo item.

**Validações do Código Real:**
- Verificar existência de handler de salvamento 
- Conferir uso de armazenamento local ou persistência em memória para listagem.
- Checar tratamento de imagem 

**Critério(s) de Sucesso:**
- Formulário salva e novo medicamento aparece na lista.
- Feedback visual de sucesso exibido.
- Campos obrigatórios validados
- Funciona em modo offline (RNF-003) pelo menos para salvar localmente.

**Métricas a Coletar:**
- Tempo para completar cadastro (segundos).
- Número de erros de validação por campo.
- Percepção de legibilidade/uso (escala 1-5).


### **CENÁRIO 10: Avaliar Cuidador**

**Requisitos:** RF-010 (Avaliação de profissionais), RNF-001 (Acessibilidade)

**Persona Alvo:** Alice Silva (familiar), Marcos Vinícius (cuidador avaliado)

**Objetivo:** Verificar se o usuário consegue atribuir nota e comentário a um cuidador e se a avaliação é refletida na interface.

**Contexto:** Após um atendimento, o familiar deseja avaliar o cuidador para manter histórico e qualidade de serviço.

**Tarefa(s):**
1. Abrir perfil do cuidador na lista.
2. Pressionar botão "Avaliar".
3. Selecionar nota (1-5) e preencher comentário curto.
4. Enviar avaliação.
5. Confirmar atualização da nota no card/perfil do cuidador.

**Validações do Código Real:**
- Verificar presença de campo de comentário e botão de envio
- Conferir se há feedback (Alert/Modal) após envio.

**Critério(s) de Sucesso:**
- Avaliação é submetida com confirmação visível.
- Nota é atualizada na UI (card/perfil) ou exibida em lista.

**Métricas a Coletar:**
- Tempo para submeter a avaliação.
- Qualidade da mensagem de confirmação (escala 1-5).


### **CENÁRIO 11: HomePage (Idoso / Cuidador / Familiar)**

**Requisitos:** RNF-001 (Acessibilidade), RF-003 (Notificações), RF-006 (Pânico)

**Persona Alvo:** Idoso, Cuidador e Familiar (cada versão de home)

**Objetivo:** Confirmar que a home apresenta os blocos relevantes por perfil: próximos medicamentos, próximas consultas, notificações e atalhos de emergência.

**Contexto:** Usuário logado acessa a home e deve enxergar, em até 5 segundos, os elementos críticos adaptados ao seu perfil.

**Tarefa(s):**
1. Logar com cada tipo de usuário (idoso, cuidador, familiar).
2. Conferir presença dos blocos principais (medicamentos, consultas, botão de pânico, atalhos rápidos).
3. Testar navegação de pelo menos um bloco (ex: tocar em próximo medicamento leva à tela de confirmação).

**Validações do Código Real:**
- Verificar renderização condicional baseada no `perfil` 
- Confirmar que botões utilizam `navigation.navigate` para destinos corretos.

**Critério(s) de Sucesso:**
- Home adapta conteúdo ao perfil; elementos críticos visíveis em <5s.
- Botões e atalhos navegam corretamente.

**Métricas a Coletar:**
- Tempo até identificar bloco principal (segundos).
- Facilidade de navegação percebida (escala 1-5).

### **CENÁRIO 12:Ativação e Configuração do Pânico**

**Requisitos:** RF-006 (Pânico), RNF-002 (Privacidade)

**Persona Alvo:** Idoso e Familiar

**Objetivo:** Testar cadastro/edição de contatos da rede de apoio e envio de alerta de pânico (teste).

**Contexto:** Usuário configura contatos de emergência e realiza um teste de envio.

**Tarefa(s):**
1. Abrir `ConfigPanico` e adicionar um contato (nome, telefone).
2. Salvar e voltar.
3. Abrir `AtivacaoPanico` e pressionar botão de teste.
4. Verificar confirmação de envio (simulado) e persistência do contato.

**Validações do Código Real:**
- Verificar handlers de adicionar/editar contatos e persistência 

**Critério(s) de Sucesso:**
 - Contatos persistem após salvar; teste de envio mostra confirmação.

**Métricas a Coletar:**
- Tempo para cadastrar contato; percepção de facilidade (escala 1-5).


### **CENÁRIO 13:Rede de Apoio (CadastrarIdoso / VincularIdoso)**

**Requisitos:** RF-011 (Rede de Apoio), RNF-002 (Consentimento)

**Persona Alvo:** Cuidador / Familiar

**Objetivo:** Verificar fluxo de cadastrar idoso na rede e vincular perfis.

**Contexto:** Cuidador cria vínculo com idoso para monitoramento.

**Tarefa(s):**
1. Abrir `RedeDeApoioIndex` → `CadastrarIdoso`.
2. Preencher dados mínimos e salvar.
3. Usar `VincularIdoso` para associar o idoso ao perfil do cuidador.
4. Verificar lista de vinculados.

**Validações do Código Real:**
- Conferir componentes `CadastrarIdoso` e `VincularIdoso` e mensagens de sucesso.

**Critério(s) de Sucesso:**
- Cadastro e vinculação aparecem na lista; mensagens claras.

**Métricas a Coletar:**
- Taxa de sucesso de vinculação na primeira tentativa.


### **CENÁRIO 14:Sinais Vitais (captura / histórico / relatório)**

**Requisitos:** RF-007 (Sinais Vitais), RNF-001 (Acessibilidade)

**Persona Alvo:** Cuidador / Familiar

**Objetivo:** Testar registro de sinais vitais, visualização de histórico e geração de relatório.

**Contexto:** Usuário registra leituras diárias e consulta histórico para acompanhamento.

**Tarefa(s):**
1. Abrir painel de sinais vitais.
2. Registrar nova leitura (ex: pressão 130/80, glicemia 100 mg/dL).
3. Conferir entrada no histórico.
4. Gerar/ver relatório simples (média/tendência).

**Validações do Código Real:**
- Verificar inputs, botão salvar e exibição cronológica; checar componente de relatório.

**Critério(s) de Sucesso:**
- Leituras salvas e visíveis no histórico; relatório apresenta médias/tendências.

**Métricas a Coletar:**
- Número de leituras registradas; facilidade percebida (escala 1-5).

## 4. Métodos de Coleta de Dados

Os dados devem ser coletados de forma estruturada, combinando métricas quantitativas, qualitativas e validação de requisitos não-funcionais (RNF).

### **A. Métricas Quantitativas**

| Métrica | Descrição | Como Medir | Meta | Ferramenta |
|---------|-----------|-----------|------|-----------|
| **Tempo de Conclusão** | Tempo total para completar cada cenário | Cronômetro ou log automático no app | Cenários 1-3: < 5 min; Cenários 4-7: < 4 min | Relógio ou analytics |
| **Latência de Alarme** | Tempo entre horário agendado e alarme tocando | Registrar horário agendado vs horário de toque | **< 1 minuto (RNF-005)** | Observação em tempo real |
| **Latência de Notificação** | Tempo entre omissão e recebimento de alerta | Registro de timestamp na app vs push recebido | **< 1 minuto (RNF-005)** | Analytics/Logs |
| **Taxa de Erro** | Quantidade de erros de entrada/validação | Contagem de mensagens de erro | ≤ 2 erros/participante | Observação |
| **Taxa de Conclusão** | % de participantes que completam cenário sem assistência | (Concluiu / Total) × 100 | ≥ 90% | Checklist |
| **Tentativas até Sucesso** | Número de vezes que usuário tenta antes de conseguir | Contagem manual | ≤ 2 tentativas | Observação |
| **Compreensão de Ícones** | Interpretação correta de ícones (🩺, 💊, 📍, ⏰, 🏥, 💻) | Pergunta: "O que este ícone significa?" | ≥ 80% de acertos | Entrevista |
| **Contraste** | Razão de contraste entre texto e fundo | Análise Visual | Cores contrastantes | Inspeção visual |
| **Tamanho de Fonte** | Altura mínima de texto na interface | Análise Visual | Tamanho | Inspeção visual |
| **Tamanho de Botão** | Dimensões de botões/elementos interativos | Análise Visual | Tamanho | Inspeção visual |

---

### **B. Validação de Requisitos Não-Funcionais (RNF)**

| RNF | Requisito | Como Validar | Critério de Sucesso |
|-----|-----------|-------------|-------------------|
| **RNF-001** | Acessibilidade | Medição de contraste, tamanho de fonte, navegação por teclado | Contraste; fonte ≥ 14px; botões ≥ 44x44 px |
| **RNF-002** | LGPD - Segurança de dados | Verificar se termo de privacidade é exibido no cadastro; validar criptografia de senhas | Termo exibido e aceito; senhas não visíveis em texto claro |
| **RNF-003** | Modo Offline | Testar alarmes sem internet; validar que notificações locais funcionam | Alarmes tocam mesmo offline; dados locais persistem |
| **RNF-004** | Multiplataforma (iOS/Android) | Testar em ambos os SO | Funcionalidades compatíveis em iOS e Android |
| **RNF-005** | Latência < 1min para notificações críticas | Registrar timestamp: alarme agendado → alarme toca; dose omitida → notificação enviada | Latência ≤ 60 segundos (meta: < 30 seg) |
| **RNF-006** | Performance - Requisições < 3seg | Medir tempo de resposta de buscas, carregamento de listas | Busca de cuidadores retorna em < 1 seg; lista de medicamentos carrega em < 2 seg |

---

### **C. Métricas Qualitativas (Observação Direta)**

**Durante o teste, o pesquisador deve registrar:**

✅ **Hesitações:**
- Usuário parou > 5 seg antes de clicar em elemento
- Perguntou "Onde clico?"
- Pareceu confuso ou olhou para pesquisador pedindo ajuda

✅ **Dificuldades Encontradas:**
- Dificuldade em ler texto (tamanho/contraste)
- Dificuldade em clicar botão pequeno (tremores, imprecisão)
- Incompreensão de campo obrigatório (*)
- Confusão em navegação (voltar, ir para próxima tela)
- Dificuldade em interpretar símbolo/ícone

✅ **Comportamentos Inesperados:**
- Múltiplos cliques no mesmo botão
- Tentativa de zoom em elementos pequenos
- Dificuldade em fechar modal/voltar
- Clique acidental em botão errado

✅ **Aspectos Positivos:**
- Interface clara e intuitiva
- Feedback bem recebido
- Satisfação ao completar tarefa

---

### **D. Questionário SUS Adaptado para MediTime**

Aplicar após cada cenário ou ao final (Escala 1-5: Discordo Totalmente → Concordo Totalmente)

**Seção 1: Facilidade e Clareza**
1. A interface foi fácil de entender
2. Os botões e campos eram claros e bem localizados
3. As mensagens de erro me ajudaram a corrigir o problema
4. Os ícones (🩺 médico, 💊 medicamento, etc) faziam sentido para mim
5. O tamanho da letra e dos botões era adequado para meus olhos

**Seção 2: Eficiência e Confiança**
6. Consegui concluir a tarefa rapidamente
7. Confiaria em usar este app para gerenciar minha medicação
8. Me senti seguro ao fornecer dados pessoais
9. Os alarmes/notificações foram claros e na hora certa
10. Eu recomendaria este app para outros idosos

**Seção 3: Acessibilidade (específico para usuários com necessidades especiais)**
11. O contraste entre texto e fundo facilitou leitura
12. Consegui clicar nos botões sem dificuldade (tremores, precisão)
13. A estrutura visual não me intimidou

**Seção 4: Confiabilidade em Emergências (para Cenário 6 - Botão de Pânico)**
14. Consegui localizar o botão de pânico rapidamente
15. Confiaria neste botão em uma emergência real
16. A notificação aos familiares me deu tranquilidade

---

### **E. Entrevista Pós-Teste (Perguntas Abertas)**

Aplicar após conclusão de todos os cenários (10-15 minutos):

**1. Satisfação Geral:**
- "O que você achou da experiência com o app no geral?"
- "Se pudesse mudar uma coisa, o que seria?"
- "Qual tela/funcionalidade você gostou mais?"

**2. Medicamentos (Cenários 2, 3):**
- "Ficou claro como confirmar que tomou o medicamento?"
- "A imagem do medicamento ajudou você a identificá-lo?"
- "Como você se sentiria usando este app todos os dias?"

**3. Emergências (Cenário 6):**
- "Você conseguiu localizar o botão de pânico facilmente?"
- "Confiaria em usar em uma emergência real?"

**4. Navegação Geral:**
- "Alguma tela ou botão o confundiu?"
- "Conseguiu encontrar facilmente o que procurava?"

**5. Acessibilidade:**
- "O tamanho da letra ficou bom para você?"
- "As cores eram fáceis de entender?"
- "Teve dificuldade em clicar em algum botão?"

**6. Segurança e Privacidade:**
- "Confiaria em usar este app com seus dados médicos?"
- "Entendeu o termo de privacidade/LGPD?"

**7. Recomendações:**
- "Recomendaria este app para amigos/familiares?"
- "Qual seria o maior benefício de usar este app?"


## 5. Cronograma

### **Cronograma por Participante**

| Etapa | Duração | Atividades |
|-------|---------|-----------|
| **Introdução e Consentimento** | 2 min | Apresentação do projeto, leitura TCLE, coleta de consentimento |
| **Testes de 7 Cenários** | 10 min | Execução sequencial |
| **Questionário SUS** | 2 min | Perguntas de escala Likert |
| **Entrevista Pós-Teste** | 2 min | Perguntas abertas e comentários |
| **Encerramento** | 1 min | Agradecimento, esclarecimentos finais |
| **TOTAL por Participante** | **17 minutos** | |

### **Cronograma Total do Projeto**

- **Participantes:** 10-15 pessoas
- **Tempo de teste:** 17 min × 12 participantes (média) = **3-4 horas de teste**
- **Análise de dados:** Codificação, agregação, gráficos = **1 hora**
- **Relatório final:** Escrita, revisão, diagramas = **1 hora**
- **TOTAL:** **5-6 horas de trabalho do projeto**
