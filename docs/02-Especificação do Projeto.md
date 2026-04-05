# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas

### Alice Silva (Familiar/Responsável)
Alice tem 46 anos, é Gerente de Projetos em uma multinacional e mora em São Paulo. Casada e mãe de dois adolescentes, ela vive a "geração sanduíche", equilibrando a carreira ascendente com o cuidado dos filhos e a saúde do pai, Sr. Waldemar, que mora em outra cidade. Extremamente organizada e usuária assídua de tecnologia para produtividade, Alice sente-se constantemente sobrecarregada e culpada pela distância física. Ela busca uma solução digital confiável que a ajude a monitorar o tratamento do pai em tempo real e encontrar cuidadores profissionais validados para garantir a segurança dele durante suas viagens de trabalho.

#### Mapa de Empatia: Alice
- O que pensa e sente? "Preciso de paz de espírito para trabalhar; sinto culpa por não estar presente fisicamente."
- O que vê? O pai ficando mais frágil e anúncios de soluções de saúde digital.
- Dores: Receber uma ligação de emergência no meio de uma reunião; falta de suporte dos irmãos no cuidado.
- Necessidades: Notificações de omissão de dose e relatórios consolidados para apresentar ao médico nas consultas.

### José Ribeiro (Idoso Independente)
José tem 78 anos, é professor universitário aposentado e viúvo, residente em Curitiba. Homem culto e orgulhoso de sua autonomia, ele insiste em morar sozinho, apesar de ter sido diagnosticado com hipertensão e diabetes. Faz uso de cinco medicamentos diários e, embora domine o WhatsApp para falar com os netos, irrita-se com interfaces complexas e ícones pequenos que não consegue enxergar sem óculos. Ele busca uma ferramenta simples que o ajude a organizar sua rotina de saúde sem que isso pareça uma vigilância invasiva da sua filha.

#### Mapa de Empatia: Sr. José
- O que escuta? A filha cobrando horários por telefone e o médico alertando sobre os riscos de não seguir a receita.
- O que fala e faz? Afirma que "está tudo sob controle", mas ocasionalmente esquece se já tomou a dose da manhã.
- Dores: Frustração por lapsos de memória recente e medo de perder sua independência.
- Necessidades: Uma tela de confirmação de dose com um toque, clara, objetiva e sem distrações visuais.

### Dirce Lopes (Idosa Assistida)
Dona Dirce tem 68 anos, é ex-costureira e mora com a filha e o neto. Recentemente diagnosticada com Parkinson em estágio inicial, ela lida com tremores leves e baixa acuidade visual. Devido à sua condição física e cognitiva, ela possui baixa familiaridade com tecnologia e depende totalmente de auxílio para gerenciar sua medicação. Ela sente-se intimidada por smartphones e busca um suporte visual e sonoro que seja compreensível para sua realidade, permitindo que ela participe do próprio cuidado de forma simples.

#### Mapa de Empatia: Dona Dirce
- O que vê? Telas de celular que parecem "embaralhadas" devido à visão cansada e aos tremores.
- O que pensa e sente? "Não quero ser um peso; meus dedos não obedecem mais como antigamente."
- Dores: Incapacidade de clicar em botões pequenos e medo de errar a dosagem por confusão visual entre as caixas.
- Necessidades: Alertas sonoros altos e uma interface visual de alto contraste e fácil leitura.

### Marcos Vinícius (Cuidador Profissional)
Marcos tem 31 anos, é Técnico de Enfermagem autônomo e presta cuidados domiciliares em turnos de 12h. Ele busca se desenvolver profissionalmente. Marcos é meticuloso com registros, mas sente que os cadernos de papel de plantão são ineficientes e geram desconfiança nas famílias. Ele busca um canal centralizado para gerenciar sua agenda, anunciar seu curriculo e registrar o status diário dos pacientes de forma profissional e rastreável.

#### Mapa de Empatia: Marcos
- O que escuta? Famílias perguntando com desconfiança se o medicamento foi realmente administrado no horário.
- O que fala e faz? Registra pressão arterial e humor do paciente; busca cursos de especialização em geriatria.
- Dores: Falta de reconhecimento técnico e instabilidade financeira como profissional autônomo.
- Necessidades: Um perfil profissional visível para novas famílias e um diário de ocorrências digital e seguro.

### Lucas Marques (Familiar de Apoio - Usuário Vinculado)
Lucas tem 20 anos, é estudante de Engenharia e neto do José. Como nativo digital, ele é o suporte tecnológico da família. Lucas é o braço direito de sua mãe, e assume o monitoramento do avô. Ele busca uma forma de estar conectado ao perfil do avô para receber alertas apenas em caso de emergência ou esquecimento, permitindo que ele ajude na gestão do cuidado enquanto foca em seus estudos.

#### Mapa de Empatia: Lucas
- O que vê? A mãe sobrecarregada com o trabalho e o cuidado constante com a saúde do avô.
- O que pensa e sente? "Posso ajudar a monitorar o avô pelo celular enquanto estudo para as provas da faculdade."
- Dores: Não saber exatamente qual remédio o avô deve tomar em situações de urgência ou dúvidas de dosagem.
- Necessidades: Poder acessar o perfil do idoso de forma vinculada para compartilhar a responsabilidade das notificações.


## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
| Idoso | Me cadastrar sozinho na plataforma | Ter autonomia no gerenciamento da minha saúde |
| Idoso | Ser cadastrado por um familiar | Ter acesso ao sistema mesmo sem familiaridade com tecnologia |
| Idoso | Gerenciar meus remédios com nome, dosagem, horário e foto | Controlar minha rotina de medicação de forma independente |
| Idoso | Receber alarmes sonoros persistentes com opção de soneca | Não perder o horário dos meus medicamentos mesmo que eu esteja distraído |
| Idoso | Confirmar com um toque simples que tomei meu medicamento | Registrar a ingestão de forma rápida e sem dificuldade |
| Idoso | Receber alerta quando meu estoque de medicamentos estiver baixo | Não ficar sem remédio por falta de reposição a tempo |
| Idoso | Gerenciar minhas consultas médicas com data, local e hora | Organizar meus compromissos médicos em um só lugar |
| Idoso | Registrar comentários sobre meu bem-estar diário | Informar minha família sobre como estou me sentindo |
| Idoso | Acionar o botão pânico em situações de emergência | Alertar meus familiares rapidamente quando precisar de socorro |
| Idoso | Visualizar meu relatório de adesão à medicação | Acompanhar meu histórico e levar informações precisas ao médico |
| Idoso | Buscar cuidadores na plataforma | Encontrar profissionais qualificados quando precisar de apoio |
| Familiar | Me cadastrar na plataforma e cadastrar idosos vinculados | Centralizar o cuidado da família em um só lugar |
| Familiar | Vincular múltiplos familiares à rede de apoio do idoso | Compartilhar a responsabilidade do monitoramento com outros membros da família |
| Familiar | Gerenciar os remédios do idoso com nome, dosagem, horário e foto | Garantir que a medicação seja seguida corretamente |
| Familiar | Ser notificado automaticamente quando o idoso não confirmar uma dose | Agir rapidamente diante de um possível esquecimento |
| Familiar | Ser alertado quando o estoque de medicamentos do idoso estiver baixo | Providenciar a reposição antes que o remédio acabe |
| Familiar | Gerenciar as consultas médicas do idoso | Acompanhar a agenda médica mesmo à distância |
| Familiar | Registrar comentários sobre o status geral do idoso | Comunicar intercorrências a outros membros da família |
| Familiar | Configurar o botão pânico ao cadastrar a conta do idoso | Definir quem será acionado e como em situações de emergência |
| Familiar | Visualizar o perfil completo do cuidador com qualificações e avaliações | Tomar uma decisão segura e informada na hora de contratar |
| Familiar | Buscar cuidadores com filtros de localização e especialidade | Encontrar o profissional mais adequado para a necessidade do idoso |
| Familiar | Visualizar o mapa de cuidadores disponíveis na região do idoso | Identificar rapidamente opções próximas sem precisar fazer buscas manuais |
| Familiar | Gerar o relatório de adesão à medicação em PDF | Apresentar um histórico consolidado ao médico nas consultas |
| Cuidador | Me cadastrar como prestador de serviço com perfil e currículo | Ser encontrado por famílias que precisam de cuidados profissionais |
| Cuidador | Assinar um plano mensal na plataforma | Ter visibilidade ativa para novas famílias e ampliar minha carteira de clientes |
| Cuidador | Cadastrar idosos sob meu cuidado | Centralizar o acompanhamento dos pacientes que atendo |
| Cuidador | Gerenciar os remédios dos idosos sob minha responsabilidade | Registrar e controlar a administração de medicamentos de forma rastreável |
| Cuidador | Registrar sinais vitais como pressão arterial e glicemia | Manter um histórico clínico confiável e demonstrar cuidado técnico às famílias |
| Cuidador | Registrar ocorrências críticas como quedas, febre e síncope | Documentar intercorrências de forma segura e informar a família imediatamente |
| Cuidador | Registrar comentários diários sobre o status geral do idoso | Manter a família informada sobre o estado do paciente de forma transparente |
| Cuidador | Acionar o botão pânico em situações de emergência | Alertar a família rapidamente quando o idoso precisar de socorro |
| Cuidador | Visualizar o relatório de adesão à medicação do idoso | Acompanhar o histórico de saúde do paciente para embasar meu cuidado |



## Modelagem do Processo de Negócio 

### Análise da Situação Atual

Problemas existentes:
      
      -Atualmente, muitos idosos enfrentam dificuldades para gerenciar suas rotinas de saúde e contatar familiares em situações de urgência. O controle de horários (como consultas e medicamentos) geralmente é feito de forma manual (anotações em papel) ou depende da memória, o que gera falhas graves.
Como funciona hoje (sem o sistema): 

    -Em uma emergência, o idoso precisa destravar o celular, procurar o aplicativo de telefone, buscar o nome do cuidador ou familiar na agenda (que muitas vezes tem letras pequenas e interface complexa) para então realizar a chamada. Esse processo é lento, propício a erros e inadequado para pessoas com limitações visuais ou motoras temporárias.

### Descrição Geral da Proposta

   -O que é:
   
    -A proposta do MediTime é atuar como um aplicativo centralizador e acessível para o gerenciamento de saúde e segurança do idoso.
   
   -Limites: 
   
    -O sistema atua como um facilitador de comunicação (via rede de apoio) e organização, mas tem o limite claro de não realizar diagnósticos ou substituir atendimento médico profissional.

   -Estratégias e Melhorias: 
   
    -A principal oportunidade de melhoria é a adaptação da interface para o público da terceira idade (botões grandes, alto contraste, ações diretas em um clique). O sistema otimiza o tempo de resposta em emergências e reduz a carga de preocupação dos familiares e cuidadores (como os contatos cadastrados na Rede de Apoio).

### Processo 1 – Ciclo de Administração e Confirmação de Medicamento

A principal oportunidade de melhoria neste processo é eliminar a dependência exclusiva da memória do paciente e garantir que a família seja avisada em caso de esquecimento, evitando erros de dosagem.

<img width="1381" height="577" alt="image" src="https://github.com/user-attachments/assets/67839fdd-ae8f-480b-aee7-c2ac820ea4c2" />



### Processo 2 –  Acionamento de Emergência (Botão de Pânico)

A oportunidade de melhoria aqui é reduzir drasticamente o tempo de comunicação em situações críticas (como quedas ou síncopes), garantindo que a rede de apoio seja acionada com apenas um toque, sem a necessidade de buscar contatos na agenda telefônica.

<img width="1382" height="598" alt="image" src="https://github.com/user-attachments/assets/11c0515f-e3aa-4caa-898b-79a5f6fe3ab5" />



## Indicadores de Desempenho

Para garantir o acompanhamento estratégico e a evolução contínua do projeto MediTime, foram definidos indicadores de desempenho estruturados com base nas perspectivas do Balanced Scorecard (BSC): Financeira, Clientes, Processos Internos e Aprendizado e Crescimento.

O objetivo principal destas métricas é mensurar não apenas a viabilidade técnica e comercial da plataforma, mas, sobretudo, o seu impacto real na qualidade de vida dos usuários. Isso inclui avaliar a eficácia do sistema na promoção da adesão aos tratamentos médicos e a agilidade da rede de apoio em situações de emergência ou omissão de doses.

A tabela a seguir apresenta detalhadamente os cinco indicadores estabelecidos:

| Indicador                               | Objetivos                                                                     | Descrição                                                                                           | Cálculo                                                       | Fonte dados                                | Perspectiva               |
| :-------------------------------------- | :---------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------- | :------------------------------------------------------------ | :----------------------------------------- | :------------------------ |
| Taxa de Adesão à Medicação              | Aumentar a adesão aos tratamentos médicos.                                    | Percentual de doses confirmadas pelo idoso em relação às agendadas.                                 | (Doses Confirmadas / Total de Doses Agendadas) \* 100         | Tabela de Histórico/Sinais Vitais (RF-007) | Clientes                  |
| Índice de Omissão e Notificação         | Mitigar riscos alertando a rede de apoio em caso de esquecimento.             | Mede a porcentagem de doses omitidas que geraram notificações automáticas ao familiar.              | (Alertas Enviados / Doses Omitidas) \* 100                    | Tabela de Notificações (RF-005)            | Processos Internos        |
| Conversão de Assinaturas Mensais        | Avaliar a viabilidade e aderência do modelo de negócio.                       | Percentual de cuidadores profissionais na plataforma que possuem assinatura mensal ativa.           | (Cuidadores com Assinatura / Total de Cuidadores) \* 100      | Tabela de Usuários/Assinaturas (RF-016)    | Financeira                |
| Eficiência de Notificações Críticas     | Garantir a segurança entregando alertas de pânico ou omissão de forma rápida. | Percentual de notificações de emergência e omissão entregues dentro da latência máxima de 1 minuto. | (Notificações \< 1min / Total de Notificações) \* 100         | Tabela de Notificações (RNF-005 e RF-006)  | Processos Internos        |
| Utilização do Marketplace de Cuidadores | Compreender a demanda das famílias para encontrar profissionais qualificados. | Proporção de familiares que utilizam a ferramenta de busca de cuidadores na plataforma.             | (Familiares que realizam buscas / Total de Familiares) \* 100 | Tabela de Logs/Buscas (RF-009)             | Aprendizado e Crescimento |


## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001| Permitir o cadastro de perfis (Idoso, Familiar e Cuidador) | ALTA | 
|RF-002| Permitir o cadastro de medicamentos com nome, dosagem, horário e foto   | ALTA |
|RF-003| Emitir alarmes persistentes com interface sonora e função soneca | ALTA | 
|RF-004| Permitir a confirmação simples da ingestão do medicamento pelo idoso   | ALTA |
|RF-005| Notificar automaticamente o familiar em caso de omissão de doses | ALTA | 
|RF-006| Disponibilizar botão de pânico configurável para emergências  | ALTA |
|RF-007| Registrar histórico completo de ingestão e sinais vitais (pressão/glicemia) | MÉDIA | 
|RF-008| Permitir a vinculação de múltiplos familiares à rede de apoio do idoso   | MÉDIA |
|RF-009| Permitir a busca de cuidadores com filtros de localização e especialidade | MÉDIA | 
|RF-010| Exibir perfil do cuidador com qualificações e avaliações   | MÉDIA |
|RF-011| Emitir relatório de adesão à medicação em PDF para acompanhamento médico| MÉDIA | 
|RF-012| Permitir inserção de comentários diários sobre o status geral do idoso   | MÉDIA |
|RF-013| Permitir o registro de ocorrências críticas (quedas, febre, síncope) | MÉDIA |
|RF-014| Notificar o usuário sobre o baixo estoque de medicamentos (Gestão de Insumos) | BAIXA |
|RF-015| Permitir o registro de consultas médicas (Data, Local e Hora) | BAIXA |
|RF-016| Implementar sistema de assinatura mensal para prestadores (Modelo de Negócio)   | BAIXA |
|RF-017| Exibir mapa interativo com localização de cuidadores próximos | BAIXA |
 
### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001| Interface de alto contraste e fontes grandes (Acessibilidade WCAG AA) | ALTA | 
|RNF-002| Garantir a segurança e criptografia de dados em conformidade com a LGPD |  ALTA |
|RNF-003| Permitir o funcionamento de alarmes e alertas básicos em modo offline | ALTA | 
|RNF-004| Ser compatível com dispositivos móveis iOS e Android (Multiplataforma) |  ALTA | 
|RNF-005| Entregar notificações críticas com latência máxima de 1 minuto | ALTA | 
|RNF-006| Processar requisições da interface em no máximo 3 segundos |  MÉDIA | 
|RNF-007| Suportar autenticação segura em dois fatores para cuidadores e admin | MÉDIA | 
|RNF-008| O código fonte deve seguir padrões de documentação técnica para manutenção |  BAIXA | 

### Diagrama de Prioridade

![alt text](<img/Diagrama de Prioridade MediTime.png>)

Aqui está a justificativa detalhada para a distribuição de cada requisito no diagrama, cruzando a técnica MoSCoW com a Matriz de Eisenhower (Urgência vs. Importância).

1. Quadrante: FAZER (Importante & Urgente)
Os requisitos "Must Have" que garantem a vida e o funcionamento básico do app.

RF-001 a RF-005: Formam o ciclo de vida da medicação. Sem o cadastro (001/002) e o alerta (003/004/005), o app é inútil. É a urgência máxima para evitar erros de dosagem.

RF-006 (Botão de Pânico): É urgente porque uma queda ou mal-estar não espera. É o recurso de segurança "extremo".

RNF-003 (Modo Offline): Se o idoso estiver sem Wi-Fi, o alarme precisa tocar. É uma dependência técnica crítica para os RFs acima.

RNF-005 (Latência de 1min): Notificações de emergência ou omissão de dose perdem o sentido se chegarem com atraso.

2. Quadrante: DECIDIR (Importante & Não Urgente)
Requisitos "Should Have" que dão qualidade técnica e clínica, mas exigem planejamento.

RF-007, RF-011 e RF-013: São dados para acompanhamento médico (Histórico, PDF, Ocorrências). São importantes para o tratamento a longo prazo, mas não impedem o idoso de tomar o remédio hoje (não são "urgentes" para o MVP imediato).

RNF-001 (Acessibilidade): Fundamental para o público-alvo, mas deve ser decidido na fase de design da interface (UI/UX) antes da codificação pesada.

RNF-002 (LGPD): A segurança de dados é vital (importante), mas é uma camada estrutural que acompanha o desenvolvimento, não uma "tarefa de incêndio".

RNF-004 (Multiplataforma): Decisão estratégica de arquitetura para alcançar todo o mercado.

3. Quadrante: DELEGAR (Não Importante & Urgente)
Funcionalidades de suporte que mantêm o ecossistema girando, mas não são o "core" do app.

RF-008 a RF-010: A busca e gestão de cuidadores externos. É "urgente" para quem precisa contratar, mas pode ser delegado a uma área de "Marketplace" ou parcerias, pois o foco principal do app é a gestão da saúde, não o RH.

RF-012 (Comentários diários): Uma tarefa operacional do cuidador. É útil para o dia a dia, mas de baixa complexidade técnica.

RNF-006 e RNF-007 (Performance e 2FA): São padrões de mercado que podem ser implementados via bibliotecas prontas (delegando a complexidade para ferramentas de terceiros como Firebase Auth ou AWS).

4. Quadrante: DELETE / ADIAR (Não Importante & Não Urgente)
Requisitos "Could Have" (Desejáveis). Se não forem feitos agora, o sistema continua operando perfeitamente.

RF-014 (Estoque): É uma conveniência logística. O usuário pode checar a caixa de remédios manualmente.

RF-015 (Consultas): O app foca em medicação; o registro de consultas é uma funcionalidade secundária que um calendário comum já resolve.

RF-016 (Assinatura): É modelo de negócio. Importante para o lucro, mas "Não Importante" para a saúde do idoso no momento do lançamento.

RF-017 (Mapa Interativo): É um "luxo" visual. A lista de cuidadores (RF-009) já cumpre o papel funcional.

RNF-008 (Documentação): Essencial para manutenção futura, mas no calor do desenvolvimento do MVP, muitas vezes é a última tarefa a ser refinada.

## Restrições

O projeto está **restrito** pelos itens apresentados na tabela a seguir:


| ID  | Restrição |  
|----|---------------------------------------------------------------|  
| 01 | A entrega do projeto deverá ocorrer até o encerramento do semestre letivo. |  
| 02 | O desenvolvimento do front-end deverá ser realizado utilizando React Native. |  
| 03 | O back-end deverá ser construído com Node.js. |  
| 04 | Devem ser utilizadas apenas ferramentas gratuitas ou disponibilizadas por licença acadêmica. |  
| 05 | O código deverá manter padrões de qualidade, seguindo boas práticas e com documentação adequada. |  
| 06 | A equipe deverá atuar de forma colaborativa, participando das etapas de planejamento, execução e validação. |  
| 07 | A aplicação deverá atender aos requisitos de conformidade com a LGPD e proteção de dados. |  
| 08 | Todo o código deve ser disponibilizado em um repositório no GitHub. |  
| 09 | O aplicativo deverá permitir uso offline para consulta de informações, exigindo internet apenas para sincronização. |  


## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 

<img width="731" height="771" alt="diagrama_caso_de_uso drawio" src="https://github.com/user-attachments/assets/0d327a50-eeba-470a-adcb-ee5d1bcb353f" />


# Matriz de Rastreabilidade

Esta matriz apresenta a relação de dependência entre todos os requisitos e artefatos do projeto **MediTime**. A repetição de todos os itens nos eixos vertical e horizontal permite uma análise de impacto completa: se um requisito na linha for alterado, os marcadores "X" nas colunas indicam quais outros requisitos ou artefatos serão afetados.

| | RF01 | RF02 | RF03 | RF04 | RF05 | RF06 | RF07 | RF08 | RF09 | RF10 | RF11 | RF12 | RF13 | RF14 | RF15 | RF16 | RF17 | RNF01 |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **RF-001** (Perfis) | | X | | | X | | | X | | | | | | | | | | | X | X |
| **RF-002** (Medic.) | X | | X | | | | | | | | | | | X | | | | | X | X |
| **RF-003** (Alarmes)| | X | | X | X | | | | | | | | | | | | | X | X | X |
| **RF-004** (Confir.)| | | X | | X | | X | | | | | | | | | | | X | X | X |
| **RF-005** (Notif.) | X | | X | X | | X | | X | | | | | | | | | | | X | X |
| **RF-006** (Pânico) | X | | | | X | | | X | | | | | X | | | | | | X | X |
| **RF-007** (Histór.)| | | | X | | | | | | | X | X | X | | | | | | X | X |
| **RF-008** (Vinc. Fam)| X | | | | X | | | | | | | | | | | | | | X | X |
| **RF-009** (Busca Cu.)| | | | | | | | | | X | | | | | | X | X | | X | X |
| **RF-010** (Perfil Cu)| | | | | | | | | X | | | | | | | | | | X | X |
| **RF-011** (Relat. PDF)| | | | | | | X | | | | | X | X | | | | | | X | X |
| **RF-012** (Coment.)| | | | | | | X | | | | X | | X | | | | | | X | X |
| **RF-013** (Ocorrên.)| | | | | | X | X | | | | X | X | | | | | | | X | X |
| **RF-014** (Estoque) | | X | | X | | | | | | | | | | | | | | | X | X |
| **RF-015** (Consult.)| X | | | | | | | | | | | | | | | | | | X | X |
| **RF-016** (Assinat.)| | | | | | | | | X | | | | | | | | | | X | X |
| **RF-017** (Mapa) | | | | | | | | | X | | | | | | | | | | X | X |
| **RNF-001** (Acessib.)| | | X | X | | | | | | | | | | | | | | | X | X |

### Legenda:
* **RF-001 a RF-017:** Requisitos Funcionais conforme especificado no projeto.
* **RNF-001:** Requisito Não Funcional de Acessibilidade (Alto Contraste/Fontes Grandes).

# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez áreas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, são: Integração, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, Comunicações, Riscos, Aquisições, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez áreas. Elas se complementam e se relacionam, de tal forma que não se deve apenas examinar uma área de forma estanque. É preciso considerar, por exemplo, que as áreas de Escopo, Cronograma e Custos estão muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

O gerenciamento de tempo do projeto MediTime foi estruturado para garantir que a solução seja entregue dentro de um ciclo de seis meses (fevereiro a julho de 2026), respeitando a curva de aprendizado necessária para garantir acessibilidade ao público idoso.

- Diagrama de rede:

O diagrama de rede a seguir estabelece a precedência das atividades. A Etapa 1 (Documentação) é o caminho crítico inicial, pois sua conclusão no início de março libera o refinamento da Arquitetura e Interface (Etapa 2). A Programação de Funcionalidades, que se estende pelas etapas 3 e 4, possui dependências diretas dos planos de testes para garantir ciclos de entrega contínuos.

Diagrama de rede simplificado notação francesa (método francês):

<img width="915" height="648" alt="image" src="https://github.com/user-attachments/assets/fa6b2a34-3ce0-4fef-bedd-2b560a7615fc" />


- Gráfico de Gantt:

O gráfico de Gantt detalha a distribuição das cinco etapas do projeto. Note-se que, em relação às entregas da Etapa 2, há uma sobreposição planejada entre o design de interface e o início da programação, otimizando o tempo de desenvolvimento. As etapas 3 e 4 funcionam em ciclos iterativos de desenvolvimento e registros de testes, culminando na Etapa 5 em julho, voltada para a consolidação dos resultados e apresentação final.

Gráfico de Gantt:

<img width="776" height="602" alt="image" src="https://github.com/user-attachments/assets/3c90d462-7f46-4514-a54a-d66b6e23f288" />

<img width="1843" height="515" alt="image" src="https://github.com/user-attachments/assets/cd1ded0e-7e9c-4249-8a25-f1d5aaaf9222" />


## Gerenciamento de Equipe

O gerenciamento adequado de tarefas e pessoas é essencial para alcançar níveis elevados de produtividade. A coordenação eficaz das equipes garante entrega no prazo, qualidade e controle de riscos. Abaixo estão responsabilidades e práticas recomendadas:

- **Gerente de Projeto**: planeja, acompanha cronograma, gerencia riscos e comunica o progresso.
- **Analista de Requisitos**: consolida requisitos, produz Documento de Contexto e Especificação do Problema.
- **Designer / UX**: wireframes e protótipos; realiza testes de usabilidade.
- **Arquitetura / Backend**: define a arquitetura, realiza integrações e garante a infraestrutura necessária.
- **Desenvolvedores**: implementam funcionalidades, corrigem bugs e fazem integrações contínuas.
- **QA / Testes**: elabora planos de teste, executa e registra resultados, valida correções.
- **Documentação**: mantém os artefatos atualizados.

<img width="1330" height="213" alt="Capturar" src="https://github.com/user-attachments/assets/b8b5f71c-e379-409e-91cb-5d6946e39cc3" />


## Gestão de Orçamento

O orçamento do projeto MediTime foi elaborado considerando os principais recursos necessários para o desenvolvimento e implantação do aplicativo. Os custos foram divididos em recursos humanos, hardware, rede, software e serviços. Os principais pontos do orçamento incluem:
- Recursos Humanos: Salários de 7 desenvolvedores júnior durante o período de desenvolvimento (6 meses), considerando encargos da CLT.
- Infraestrutura (Hardware): Equipamentos para a equipe e dispositivos de teste (Android e iOS) para validação do aplicativo e das notificações.
- Rede: Custos básicos de conectividade/suporte durante o período do projeto.
- Software e Licenças: Ferramentas essenciais de desenvolvimento, monitoramento e contas de publicação (Google Play e Apple).
- Serviços: Consultoria em UX/UI e acessibilidade, testes de usabilidade, QA e revisão básica de segurança/LGPD.

O total estimado do orçamento para o desenvolvimento do MediTime é de aproximadamente R$ 281.200,00, garantindo que o projeto seja executado com qualidade e dentro dos padrões esperados.

<p align="center">
<img  src="https://github.com/user-attachments/assets/cb4ede93-4fd1-4e6f-be83-c460408e035e" width="500">
</p>

<h4 align="center">FIGURA XX - Quadro de Gestão de Custos</h4>


