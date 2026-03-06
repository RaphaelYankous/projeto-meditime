# EspecificaÃ§Ãµes do Projeto

<span style="color:red">PrÃ©-requisitos: <a href="1-DocumentaÃ§Ã£o de Contexto.md"> DocumentaÃ§Ã£o de Contexto</a></span>

DefiniÃ§Ã£o do problema e ideia de soluÃ§Ã£o a partir da perspectiva do usuÃ¡rio. Ã‰ composta pela definiÃ§Ã£o do  diagrama de personas, histÃ³rias de usuÃ¡rios, requisitos funcionais e nÃ£o funcionais alÃ©m das restriÃ§Ãµes do projeto.

Apresente uma visÃ£o geral do que serÃ¡ abordado nesta parte do documento, enumerando as tÃ©cnicas e/ou ferramentas utilizadas para realizar a especificaÃ§Ãµes do projeto

## Personas

### Alice Silva (Familiar/ResponsÃ¡vel)
Alice tem 46 anos, Ã© Gerente de Projetos em uma multinacional e mora em SÃ£o Paulo. Casada e mÃ£e de dois adolescentes, ela vive a "geraÃ§Ã£o sanduÃ­che", equilibrando a carreira ascendente com o cuidado dos filhos e a saÃºde do pai, Sr. Waldemar, que mora em outra cidade. Extremamente organizada e usuÃ¡ria assÃ­dua de tecnologia para produtividade, Alice sente-se constantemente sobrecarregada e culpada pela distÃ¢ncia fÃ­sica. Ela busca uma soluÃ§Ã£o digital confiÃ¡vel que a ajude a monitorar o tratamento do pai em tempo real e encontrar cuidadores profissionais validados para garantir a seguranÃ§a dele durante suas viagens de trabalho.

#### Mapa de Empatia: Alice
- O que pensa e sente? "Preciso de paz de espÃ­rito para trabalhar; sinto culpa por nÃ£o estar presente fisicamente."
- O que vÃª? O pai ficando mais frÃ¡gil e anÃºncios de soluÃ§Ãµes de saÃºde digital.
- Dores: Receber uma ligaÃ§Ã£o de emergÃªncia no meio de uma reuniÃ£o; falta de suporte dos irmÃ£os no cuidado.
- Necessidades: NotificaÃ§Ãµes de omissÃ£o de dose e relatÃ³rios consolidados para apresentar ao mÃ©dico nas consultas.

### JosÃ© Ribeiro (Idoso Independente)
JosÃ© tem 78 anos, Ã© professor universitÃ¡rio aposentado e viÃºvo, residente em Curitiba. Homem culto e orgulhoso de sua autonomia, ele insiste em morar sozinho, apesar de ter sido diagnosticado com hipertensÃ£o e diabetes. Faz uso de cinco medicamentos diÃ¡rios e, embora domine o WhatsApp para falar com os netos, irrita-se com interfaces complexas e Ã­cones pequenos que nÃ£o consegue enxergar sem Ã³culos. Ele busca uma ferramenta simples que o ajude a organizar sua rotina de saÃºde sem que isso pareÃ§a uma vigilÃ¢ncia invasiva da sua filha.

#### Mapa de Empatia: Sr. JosÃ©
- O que escuta? A filha cobrando horÃ¡rios por telefone e o mÃ©dico alertando sobre os riscos de nÃ£o seguir a receita.
- O que fala e faz? Afirma que "estÃ¡ tudo sob controle", mas ocasionalmente esquece se jÃ¡ tomou a dose da manhÃ£.
- Dores: FrustraÃ§Ã£o por lapsos de memÃ³ria recente e medo de perder sua independÃªncia.
- Necessidades: Uma tela de confirmaÃ§Ã£o de dose com um toque, clara, objetiva e sem distraÃ§Ãµes visuais.

### Dirce Lopes (Idosa Assistida)
Dona Dirce tem 68 anos, Ã© ex-costureira e mora com a filha e o neto. Recentemente diagnosticada com Parkinson em estÃ¡gio inicial, ela lida com tremores leves e baixa acuidade visual. Devido Ã  sua condiÃ§Ã£o fÃ­sica e cognitiva, ela possui baixa familiaridade com tecnologia e depende totalmente de auxÃ­lio para gerenciar sua medicaÃ§Ã£o. Ela sente-se intimidada por smartphones e busca um suporte visual e sonoro que seja compreensÃ­vel para sua realidade, permitindo que ela participe do prÃ³prio cuidado de forma simples.

#### Mapa de Empatia: Dona Dirce
- O que vÃª? Telas de celular que parecem "embaralhadas" devido Ã  visÃ£o cansada e aos tremores.
- O que pensa e sente? "NÃ£o quero ser um peso; meus dedos nÃ£o obedecem mais como antigamente."
- Dores: Incapacidade de clicar em botÃµes pequenos e medo de errar a dosagem por confusÃ£o visual entre as caixas.
- Necessidades: Alertas sonoros altos e uma interface visual de alto contraste e fÃ¡cil leitura.

### Marcos VinÃ­cius (Cuidador Profissional)
Marcos tem 31 anos, Ã© TÃ©cnico de Enfermagem autÃ´nomo e presta cuidados domiciliares em turnos de 12h. Ele busca se desenvolver profissionalmente. Marcos Ã© meticuloso com registros, mas sente que os cadernos de papel de plantÃ£o sÃ£o ineficientes e geram desconfianÃ§a nas famÃ­lias. Ele busca um canal centralizado para gerenciar sua agenda, anunciar seu curriculo e registrar o status diÃ¡rio dos pacientes de forma profissional e rastreÃ¡vel.

#### Mapa de Empatia: Marcos
- O que escuta? FamÃ­lias perguntando com desconfianÃ§a se o medicamento foi realmente administrado no horÃ¡rio.
- O que fala e faz? Registra pressÃ£o arterial e humor do paciente; busca cursos de especializaÃ§Ã£o em geriatria.
- Dores: Falta de reconhecimento tÃ©cnico e instabilidade financeira como profissional autÃ´nomo.
- Necessidades: Um perfil profissional visÃ­vel para novas famÃ­lias e um diÃ¡rio de ocorrÃªncias digital e seguro.

### Lucas Marques (Familiar de Apoio - UsuÃ¡rio Vinculado)
Lucas tem 20 anos, Ã© estudante de Engenharia e neto do JosÃ©. Como nativo digital, ele Ã© o suporte tecnolÃ³gico da famÃ­lia. Lucas Ã© o braÃ§o direito de sua mÃ£e, e assume o monitoramento do avÃ´. Ele busca uma forma de estar conectado ao perfil do avÃ´ para receber alertas apenas em caso de emergÃªncia ou esquecimento, permitindo que ele ajude na gestÃ£o do cuidado enquanto foca em seus estudos.

#### Mapa de Empatia: Lucas
- O que vÃª? A mÃ£e sobrecarregada com o trabalho e o cuidado constante com a saÃºde do avÃ´.
- O que pensa e sente? "Posso ajudar a monitorar o avÃ´ pelo celular enquanto estudo para as provas da faculdade."
- Dores: NÃ£o saber exatamente qual remÃ©dio o avÃ´ deve tomar em situaÃ§Ãµes de urgÃªncia ou dÃºvidas de dosagem.
- Necessidades: Poder acessar o perfil do idoso de forma vinculada para compartilhar a responsabilidade das notificaÃ§Ãµes.


## HistÃ³rias de UsuÃ¡rios

Com base na anÃ¡lise das personas forma identificadas as seguintes histÃ³rias de usuÃ¡rios:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
| Idoso | Me cadastrar sozinho na plataforma | Ter autonomia no gerenciamento da minha saÃºde |
| Idoso | Ser cadastrado por um familiar | Ter acesso ao sistema mesmo sem familiaridade com tecnologia |
| Idoso | Gerenciar meus remÃ©dios com nome, dosagem, horÃ¡rio e foto | Controlar minha rotina de medicaÃ§Ã£o de forma independente |
| Idoso | Receber alarmes sonoros persistentes com opÃ§Ã£o de soneca | NÃ£o perder o horÃ¡rio dos meus medicamentos mesmo que eu esteja distraÃ­do |
| Idoso | Confirmar com um toque simples que tomei meu medicamento | Registrar a ingestÃ£o de forma rÃ¡pida e sem dificuldade |
| Idoso | Receber alerta quando meu estoque de medicamentos estiver baixo | NÃ£o ficar sem remÃ©dio por falta de reposiÃ§Ã£o a tempo |
| Idoso | Gerenciar minhas consultas mÃ©dicas com data, local e hora | Organizar meus compromissos mÃ©dicos em um sÃ³ lugar |
| Idoso | Registrar comentÃ¡rios sobre meu bem-estar diÃ¡rio | Informar minha famÃ­lia sobre como estou me sentindo |
| Idoso | Acionar o botÃ£o pÃ¢nico em situaÃ§Ãµes de emergÃªncia | Alertar meus familiares rapidamente quando precisar de socorro |
| Idoso | Visualizar meu relatÃ³rio de adesÃ£o Ã  medicaÃ§Ã£o | Acompanhar meu histÃ³rico e levar informaÃ§Ãµes precisas ao mÃ©dico |
| Idoso | Buscar cuidadores na plataforma | Encontrar profissionais qualificados quando precisar de apoio |
| Familiar | Me cadastrar na plataforma e cadastrar idosos vinculados | Centralizar o cuidado da famÃ­lia em um sÃ³ lugar |
| Familiar | Vincular mÃºltiplos familiares Ã  rede de apoio do idoso | Compartilhar a responsabilidade do monitoramento com outros membros da famÃ­lia |
| Familiar | Gerenciar os remÃ©dios do idoso com nome, dosagem, horÃ¡rio e foto | Garantir que a medicaÃ§Ã£o seja seguida corretamente |
| Familiar | Ser notificado automaticamente quando o idoso nÃ£o confirmar uma dose | Agir rapidamente diante de um possÃ­vel esquecimento |
| Familiar | Ser alertado quando o estoque de medicamentos do idoso estiver baixo | Providenciar a reposiÃ§Ã£o antes que o remÃ©dio acabe |
| Familiar | Gerenciar as consultas mÃ©dicas do idoso | Acompanhar a agenda mÃ©dica mesmo Ã  distÃ¢ncia |
| Familiar | Registrar comentÃ¡rios sobre o status geral do idoso | Comunicar intercorrÃªncias a outros membros da famÃ­lia |
| Familiar | Configurar o botÃ£o pÃ¢nico ao cadastrar a conta do idoso | Definir quem serÃ¡ acionado e como em situaÃ§Ãµes de emergÃªncia |
| Familiar | Visualizar o perfil completo do cuidador com qualificaÃ§Ãµes e avaliaÃ§Ãµes | Tomar uma decisÃ£o segura e informada na hora de contratar |
| Familiar | Buscar cuidadores com filtros de localizaÃ§Ã£o e especialidade | Encontrar o profissional mais adequado para a necessidade do idoso |
| Familiar | Visualizar o mapa de cuidadores disponÃ­veis na regiÃ£o do idoso | Identificar rapidamente opÃ§Ãµes prÃ³ximas sem precisar fazer buscas manuais |
| Familiar | Gerar o relatÃ³rio de adesÃ£o Ã  medicaÃ§Ã£o em PDF | Apresentar um histÃ³rico consolidado ao mÃ©dico nas consultas |
| Cuidador | Me cadastrar como prestador de serviÃ§o com perfil e currÃ­culo | Ser encontrado por famÃ­lias que precisam de cuidados profissionais |
| Cuidador | Assinar um plano mensal na plataforma | Ter visibilidade ativa para novas famÃ­lias e ampliar minha carteira de clientes |
| Cuidador | Cadastrar idosos sob meu cuidado | Centralizar o acompanhamento dos pacientes que atendo |
| Cuidador | Gerenciar os remÃ©dios dos idosos sob minha responsabilidade | Registrar e controlar a administraÃ§Ã£o de medicamentos de forma rastreÃ¡vel |
| Cuidador | Registrar sinais vitais como pressÃ£o arterial e glicemia | Manter um histÃ³rico clÃ­nico confiÃ¡vel e demonstrar cuidado tÃ©cnico Ã s famÃ­lias |
| Cuidador | Registrar ocorrÃªncias crÃ­ticas como quedas, febre e sÃ­ncope | Documentar intercorrÃªncias de forma segura e informar a famÃ­lia imediatamente |
| Cuidador | Registrar comentÃ¡rios diÃ¡rios sobre o status geral do idoso | Manter a famÃ­lia informada sobre o estado do paciente de forma transparente |
| Cuidador | Acionar o botÃ£o pÃ¢nico em situaÃ§Ãµes de emergÃªncia | Alertar a famÃ­lia rapidamente quando o idoso precisar de socorro |
| Cuidador | Visualizar o relatÃ³rio de adesÃ£o Ã  medicaÃ§Ã£o do idoso | Acompanhar o histÃ³rico de saÃºde do paciente para embasar meu cuidado |



## Modelagem do Processo de NegÃ³cio 

### AnÃ¡lise da SituaÃ§Ã£o Atual

Apresente aqui os problemas existentes que viabilizam sua proposta. Apresente o modelo do sistema como ele funciona hoje. Caso sua proposta seja inovadora e nÃ£o existam processos claramente definidos, apresente como as tarefas que o seu sistema pretende implementar sÃ£o executadas atualmente, mesmo que nÃ£o se utilize tecnologia computacional. 

### DescriÃ§Ã£o Geral da Proposta

Apresente aqui uma descriÃ§Ã£o da sua proposta abordando seus limites e suas ligaÃ§Ãµes com as estratÃ©gias e objetivos do negÃ³cio. Apresente aqui as oportunidades de melhorias.

### Processo 1 â€“ NOME DO PROCESSO

Apresente aqui o nome e as oportunidades de melhorias para o processo 1. Em seguida, apresente o modelo do processo 1, descrito no padrÃ£o BPMN. 

![Processo 1](img/02-bpmn-proc1.png)

### Processo 2 â€“ NOME DO PROCESSO

Apresente aqui o nome e as oportunidades de melhorias para o processo 2. Em seguida, apresente o modelo do processo 2, descrito no padrÃ£o BPMN.

![Processo 2](img/02-bpmn-proc2.png)

## Indicadores de Desempenho

Apresente aqui os principais indicadores de desempenho e algumas metas para o processo. AtenÃ§Ã£o: as informaÃ§Ãµes necessÃ¡rias para gerar os indicadores devem estar contempladas no diagrama de classe. Colocar no mÃ­nimo 5 indicadores. 

Usar o seguinte modelo: 

![Indicadores de Desempenho](img/02-indic-desemp.png)
Obs.: todas as informaÃ§Ãµes para gerar os indicadores devem estar no diagrama de classeâ€¯a ser apresentado a posteriori. 

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e nÃ£o funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma tÃ©cnica de priorizaÃ§Ã£o de requisitos e detalhar como a tÃ©cnica foi aplicada.

### Requisitos Funcionais

|ID    | DescriÃ§Ã£o do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-001| Permitir o cadastro de perfis (Idoso, Familiar e Cuidador) | ALTA | 
|RF-002| Permitir o cadastro de medicamentos com nome, dosagem, horÃ¡rio e foto   | ALTA |
|RF-003| Emitir alarmes persistentes com interface sonora e funÃ§Ã£o soneca | ALTA | 
|RF-004| Permitir a confirmaÃ§Ã£o simples da ingestÃ£o do medicamento pelo idoso   | ALTA |
|RF-005| Notificar automaticamente o familiar em caso de omissÃ£o de doses | ALTA | 
|RF-006| Disponibilizar botÃ£o de pÃ¢nico configurÃ¡vel para emergÃªncias  | ALTA |
|RF-007| Registrar histÃ³rico completo de ingestÃ£o e sinais vitais (pressÃ£o/glicemia) | MÃ‰DIA | 
|RF-008| Permitir a vinculaÃ§Ã£o de mÃºltiplos familiares Ã  rede de apoio do idoso   | MÃ‰DIA |
|RF-009| Permitir a busca de cuidadores com filtros de localizaÃ§Ã£o e especialidade | MÃ‰DIA | 
|RF-010| Exibir perfil do cuidador com qualificaÃ§Ãµes e avaliaÃ§Ãµes   | MÃ‰DIA |
|RF-011| Emitir relatÃ³rio de adesÃ£o Ã  medicaÃ§Ã£o em PDF para acompanhamento mÃ©dico| MÃ‰DIA | 
|RF-012| Permitir inserÃ§Ã£o de comentÃ¡rios diÃ¡rios sobre o status geral do idoso   | MÃ‰DIA |
|RF-013| Permitir o registro de ocorrÃªncias crÃ­ticas (quedas, febre, sÃ­ncope) | MÃ‰DIA |
|RF-014| Notificar o usuÃ¡rio sobre o baixo estoque de medicamentos (GestÃ£o de Insumos) | BAIXA |
|RF-015| Permitir o registro de consultas mÃ©dicas (Data, Local e Hora) | BAIXA |
|RF-016| Implementar sistema de assinatura mensal para prestadores (Modelo de NegÃ³cio)   | BAIXA |
|RF-017| Exibir mapa interativo com localizaÃ§Ã£o de cuidadores prÃ³ximos | BAIXA |
 
### Requisitos nÃ£o Funcionais

|ID     | DescriÃ§Ã£o do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-001| Interface de alto contraste e fontes grandes (Acessibilidade WCAG AA) | ALTA | 
|RNF-002| Garantir a seguranÃ§a e criptografia de dados em conformidade com a LGPD |  ALTA |
|RNF-003| Permitir o funcionamento de alarmes e alertas bÃ¡sicos em modo offline | ALTA | 
|RNF-004| Ser compatÃ­vel com dispositivos mÃ³veis iOS e Android (Multiplataforma) |  ALTA | 
|RNF-005| Entregar notificaÃ§Ãµes crÃ­ticas com latÃªncia mÃ¡xima de 1 minuto | ALTA | 
|RNF-006| Processar requisiÃ§Ãµes da interface em no mÃ¡ximo 3 segundos |  MÃ‰DIA | 
|RNF-007| Suportar autenticaÃ§Ã£o segura em dois fatores para cuidadores e admin | MÃ‰DIA | 
|RNF-008| O cÃ³digo fonte deve seguir padrÃµes de documentaÃ§Ã£o tÃ©cnica para manutenÃ§Ã£o |  BAIXA | 

### Diagrama de Prioridade

![alt text](<img/Diagrama de Prioridade MediTime.png>)

Aqui estÃ¡ a justificativa detalhada para a distribuiÃ§Ã£o de cada requisito no diagrama, cruzando a tÃ©cnica MoSCoW com a Matriz de Eisenhower (UrgÃªncia vs. ImportÃ¢ncia).

1. Quadrante: FAZER (Importante & Urgente)
Os requisitos "Must Have" que garantem a vida e o funcionamento bÃ¡sico do app.

RF-001 a RF-005: Formam o ciclo de vida da medicaÃ§Ã£o. Sem o cadastro (001/002) e o alerta (003/004/005), o app Ã© inÃºtil. Ã‰ a urgÃªncia mÃ¡xima para evitar erros de dosagem.

RF-006 (BotÃ£o de PÃ¢nico): Ã‰ urgente porque uma queda ou mal-estar nÃ£o espera. Ã‰ o recurso de seguranÃ§a "extremo".

RNF-003 (Modo Offline): Se o idoso estiver sem Wi-Fi, o alarme precisa tocar. Ã‰ uma dependÃªncia tÃ©cnica crÃ­tica para os RFs acima.

RNF-005 (LatÃªncia de 1min): NotificaÃ§Ãµes de emergÃªncia ou omissÃ£o de dose perdem o sentido se chegarem com atraso.

2. Quadrante: DECIDIR (Importante & NÃ£o Urgente)
Requisitos "Should Have" que dÃ£o qualidade tÃ©cnica e clÃ­nica, mas exigem planejamento.

RF-007, RF-011 e RF-013: SÃ£o dados para acompanhamento mÃ©dico (HistÃ³rico, PDF, OcorrÃªncias). SÃ£o importantes para o tratamento a longo prazo, mas nÃ£o impedem o idoso de tomar o remÃ©dio hoje (nÃ£o sÃ£o "urgentes" para o MVP imediato).

RNF-001 (Acessibilidade): Fundamental para o pÃºblico-alvo, mas deve ser decidido na fase de design da interface (UI/UX) antes da codificaÃ§Ã£o pesada.

RNF-002 (LGPD): A seguranÃ§a de dados Ã© vital (importante), mas Ã© uma camada estrutural que acompanha o desenvolvimento, nÃ£o uma "tarefa de incÃªndio".

RNF-004 (Multiplataforma): DecisÃ£o estratÃ©gica de arquitetura para alcanÃ§ar todo o mercado.

3. Quadrante: DELEGAR (NÃ£o Importante & Urgente)
Funcionalidades de suporte que mantÃªm o ecossistema girando, mas nÃ£o sÃ£o o "core" do app.

RF-008 a RF-010: A busca e gestÃ£o de cuidadores externos. Ã‰ "urgente" para quem precisa contratar, mas pode ser delegado a uma Ã¡rea de "Marketplace" ou parcerias, pois o foco principal do app Ã© a gestÃ£o da saÃºde, nÃ£o o RH.

RF-012 (ComentÃ¡rios diÃ¡rios): Uma tarefa operacional do cuidador. Ã‰ Ãºtil para o dia a dia, mas de baixa complexidade tÃ©cnica.

RNF-006 e RNF-007 (Performance e 2FA): SÃ£o padrÃµes de mercado que podem ser implementados via bibliotecas prontas (delegando a complexidade para ferramentas de terceiros como Firebase Auth ou AWS).

4. Quadrante: DELETE / ADIAR (NÃ£o Importante & NÃ£o Urgente)
Requisitos "Could Have" (DesejÃ¡veis). Se nÃ£o forem feitos agora, o sistema continua operando perfeitamente.

RF-014 (Estoque): Ã‰ uma conveniÃªncia logÃ­stica. O usuÃ¡rio pode checar a caixa de remÃ©dios manualmente.

RF-015 (Consultas): O app foca em medicaÃ§Ã£o; o registro de consultas Ã© uma funcionalidade secundÃ¡ria que um calendÃ¡rio comum jÃ¡ resolve.

RF-016 (Assinatura): Ã‰ modelo de negÃ³cio. Importante para o lucro, mas "NÃ£o Importante" para a saÃºde do idoso no momento do lanÃ§amento.

RF-017 (Mapa Interativo): Ã‰ um "luxo" visual. A lista de cuidadores (RF-009) jÃ¡ cumpre o papel funcional.

RNF-008 (DocumentaÃ§Ã£o): Essencial para manutenÃ§Ã£o futura, mas no calor do desenvolvimento do MVP, muitas vezes Ã© a Ãºltima tarefa a ser refinada.

## RestriÃ§Ãµes

O projeto estÃ¡ **restrito** pelos itens apresentados na tabela a seguir:


| ID  | RestriÃ§Ã£o |  
|----|---------------------------------------------------------------|  
| 01 | A entrega do projeto deverÃ¡ ocorrer atÃ© o encerramento do semestre letivo. |  
| 02 | O desenvolvimento do front-end deverÃ¡ ser realizado utilizando React Native. |  
| 03 | O back-end deverÃ¡ ser construÃ­do com Node.js. |  
| 04 | Devem ser utilizadas apenas ferramentas gratuitas ou disponibilizadas por licenÃ§a acadÃªmica. |  
| 05 | O cÃ³digo deverÃ¡ manter padrÃµes de qualidade, seguindo boas prÃ¡ticas e com documentaÃ§Ã£o adequada. |  
| 06 | A equipe deverÃ¡ atuar de forma colaborativa, participando das etapas de planejamento, execuÃ§Ã£o e validaÃ§Ã£o. |  
| 07 | A aplicaÃ§Ã£o deverÃ¡ atender aos requisitos de conformidade com a LGPD e proteÃ§Ã£o de dados. |  
| 08 | Todo o cÃ³digo deve ser disponibilizado em um repositÃ³rio no GitHub. |  
| 09 | O aplicativo deverÃ¡ permitir uso offline para consulta de informaÃ§Ãµes, exigindo internet apenas para sincronizaÃ§Ã£o. |  


## Diagrama de Casos de Uso

O diagrama de casos de uso Ã© o prÃ³ximo passo apÃ³s a elicitaÃ§Ã£o de requisitos, que utiliza um modelo grÃ¡fico e uma tabela com as descriÃ§Ãµes sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicaÃ§Ã£o dos atores, casos de uso e seus relacionamentos. 

As referÃªncias abaixo irÃ£o auxiliÃ¡-lo na geraÃ§Ã£o do artefato â€œDiagrama de Casos de Usoâ€.

> **Links Ãšteis**:
> - [Criando Casos de Uso](https://www.ibm.com/docs/pt-br/elm/6.0?topic=requirements-creating-use-cases)
> - [Como Criar Diagrama de Caso de Uso: Tutorial Passo a Passo](https://gitmind.com/pt/fazer-diagrama-de-caso-uso.html/)
> - [Lucidchart](https://www.lucidchart.com/)
> - [Astah](https://astah.net/)
> - [Diagrams](https://app.diagrams.net/)

# Matriz de Rastreabilidade

A matriz de rastreabilidade Ã© uma ferramenta usada para facilitar a visualizaÃ§Ã£o dos relacionamento entre requisitos e outros artefatos ou objetos, permitindo a rastreabilidade entre os requisitos e os objetivos de negÃ³cio. 

A matriz deve contemplar todos os elementos relevantes que fazem parte do sistema, conforme a figura meramente ilustrativa apresentada a seguir.

![Exemplo de matriz de rastreabilidade](img/02-matriz-rastreabilidade.png)

> **Links Ãšteis**:
> - [Artigo Engenharia de Software 13 - Rastreabilidade](https://www.devmedia.com.br/artigo-engenharia-de-software-13-rastreabilidade/12822/)
> - [VerificaÃ§Ã£o da rastreabilidade de requisitos usando a integraÃ§Ã£o do IBM Rational RequisitePro e do IBM ClearQuest Test Manager](https://developer.ibm.com/br/tutorials/requirementstraceabilityverificationusingrrpandcctm/)
> - [IBM Engineering Lifecycle Optimization â€“ Publishing](https://www.ibm.com/br-pt/products/engineering-lifecycle-optimization/publishing/)


# Gerenciamento de Projeto

De acordo com o PMBoK v6 as dez Ã¡reas que constituem os pilares para gerenciar projetos, e que caracterizam a multidisciplinaridade envolvida, sÃ£o: IntegraÃ§Ã£o, Escopo, Cronograma (Tempo), Custos, Qualidade, Recursos, ComunicaÃ§Ãµes, Riscos, AquisiÃ§Ãµes, Partes Interessadas. Para desenvolver projetos um profissional deve se preocupar em gerenciar todas essas dez Ã¡reas. Elas se complementam e se relacionam, de tal forma que nÃ£o se deve apenas examinar uma Ã¡rea de forma estanque. Ã‰ preciso considerar, por exemplo, que as Ã¡reas de Escopo, Cronograma e Custos estÃ£o muito relacionadas. Assim, se eu amplio o escopo de um projeto eu posso afetar seu cronograma e seus custos.

## Gerenciamento de Tempo

Com diagramas bem organizados que permitem gerenciar o tempo nos projetos, o gerente de projetos agenda e coordena tarefas dentro de um projeto para estimar o tempo necessÃ¡rio de conclusÃ£o.

![Diagrama de rede simplificado notaÃ§Ã£o francesa (mÃ©todo francÃªs)](img/02-diagrama-rede-simplificado.png)

O grÃ¡fico de Gantt ou diagrama de Gantt tambÃ©m Ã© uma ferramenta visual utilizada para controlar e gerenciar o cronograma de atividades de um projeto. Com ele, Ã© possÃ­vel listar tudo que precisa ser feito para colocar o projeto em prÃ¡tica, dividir em atividades e estimar o tempo necessÃ¡rio para executÃ¡-las.

![GrÃ¡fico de Gantt](img/02-grafico-gantt.png)

## Gerenciamento de Equipe

O gerenciamento adequado de tarefas contribuirÃ¡ para que o projeto alcance altos nÃ­veis de produtividade. Por isso, Ã© fundamental que ocorra a gestÃ£o de tarefas e de pessoas, de modo que os times envolvidos no projeto possam ser facilmente gerenciados. 

![Simple Project Timeline](img/02-project-timeline.png)

## GestÃ£o de OrÃ§amento

O orÃ§amento do projeto MediTime foi elaborado considerando os principais recursos necessÃ¡rios para o desenvolvimento e implantaÃ§Ã£o do aplicativo. Os custos foram divididos em recursos humanos, hardware, rede, software e serviÃ§os. Os principais pontos do orÃ§amento incluem:
- Recursos Humanos: SalÃ¡rios de 7 desenvolvedores jÃºnior durante o perÃ­odo de desenvolvimento (6 meses), considerando encargos da CLT.
- Infraestrutura (Hardware): Equipamentos para a equipe e dispositivos de teste (Android e iOS) para validaÃ§Ã£o do aplicativo e das notificaÃ§Ãµes.
- Rede: Custos bÃ¡sicos de conectividade/suporte durante o perÃ­odo do projeto.
- Software e LicenÃ§as: Ferramentas essenciais de desenvolvimento, monitoramento e contas de publicaÃ§Ã£o (Google Play e Apple).
- ServiÃ§os: Consultoria em UX/UI e acessibilidade, testes de usabilidade, QA e revisÃ£o bÃ¡sica de seguranÃ§a/LGPD.

O total estimado do orÃ§amento para o desenvolvimento do MediTime Ã© de aproximadamente R$ 281.200,00, garantindo que o projeto seja executado com qualidade e dentro dos padrÃµes esperados.

<p align="center">
<img  src="https://github.com/user-attachments/assets/cb4ede93-4fd1-4e6f-be83-c460408e035e" width="500">
</p>

<h4 align="center">FIGURA XX - Quadro de GestÃ£o de Custos</h4>


