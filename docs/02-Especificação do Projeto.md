# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="1-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas

Pedro Paulo tem 26 anos, é arquiteto recém-formado e autônomo. Pensa em se desenvolver profissionalmente através de um mestrado fora do país, pois adora viajar, é solteiro e sempre quis fazer um intercâmbio. Está buscando uma agência que o ajude a encontrar universidades na Europa que aceitem alunos estrangeiros.

Enumere e detalhe as personas da sua solução. Para tanto, baseie-se tanto nos documentos disponibilizados na disciplina e/ou nos seguintes links:

> **Links Úteis**:
> - [Rock Content](https://rockcontent.com/blog/personas/)
> - [Hotmart](https://blog.hotmart.com/pt-br/como-criar-persona-negocio/)
> - [O que é persona?](https://resultadosdigitais.com.br/blog/persona-o-que-e/)
> - [Persona x Público-alvo](https://flammo.com.br/blog/persona-e-publico-alvo-qual-a-diferenca/)
> - [Mapa de Empatia](https://resultadosdigitais.com.br/blog/mapa-da-empatia/)
> - [Mapa de Stalkeholders](https://www.racecomunicacao.com.br/blog/como-fazer-o-mapeamento-de-stakeholders/)
>
Lembre-se que você deve ser enumerar e descrever precisamente e personalizada todos os clientes ideais que sua solução almeja.

## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|Usuário do sistema  | Registrar minhas tarefas           | Não esquecer de fazê-las               |
|Administrador       | Alterar permissões                 | Permitir que possam administrar contas |

Apresente aqui as histórias de usuário que são relevantes para o projeto de sua solução. As Histórias de Usuário consistem em uma ferramenta poderosa para a compreensão e elicitação dos requisitos funcionais e não funcionais da sua aplicação. Se possível, agrupe as histórias de usuário por contexto, para facilitar consultas recorrentes à essa parte do documento.

> **Links Úteis**:
> - [Histórias de usuários com exemplos e template](https://www.atlassian.com/br/agile/project-management/user-stories)
> - [Como escrever boas histórias de usuário (User Stories)](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)
> - [User Stories: requisitos que humanos entendem](https://www.luiztools.com.br/post/user-stories-descricao-de-requisitos-que-humanos-entendem/)
> - [Histórias de Usuários: mais exemplos](https://www.reqview.com/doc/user-stories-example.html)
> - [9 Common User Story Mistakes](https://airfocus.com/blog/user-story-mistakes/)

## Modelagem do Processo de Negócio 

### Análise da Situação Atual

Apresente aqui os problemas existentes que viabilizam sua proposta. Apresente o modelo do sistema como ele funciona hoje. Caso sua proposta seja inovadora e não existam processos claramente definidos, apresente como as tarefas que o seu sistema pretende implementar são executadas atualmente, mesmo que não se utilize tecnologia computacional. 

### Descrição Geral da Proposta

Apresente aqui uma descrição da sua proposta abordando seus limites e suas ligações com as estratégias e objetivos do negócio. Apresente aqui as oportunidades de melhorias.

### Processo 1 – NOME DO PROCESSO

Apresente aqui o nome e as oportunidades de melhorias para o processo 1. Em seguida, apresente o modelo do processo 1, descrito no padrão BPMN. 

![Processo 1](img/02-bpmn-proc1.png)

### Processo 2 – NOME DO PROCESSO

Apresente aqui o nome e as oportunidades de melhorias para o processo 2. Em seguida, apresente o modelo do processo 2, descrito no padrão BPMN.

![Processo 2](img/02-bpmn-proc2.png)

## Indicadores de Desempenho

Apresente aqui os principais indicadores de desempenho e algumas metas para o processo. Atenção: as informações necessárias para gerar os indicadores devem estar contempladas no diagrama de classe. Colocar no mínimo 5 indicadores. 

Usar o seguinte modelo: 

![Indicadores de Desempenho](img/02-indic-desemp.png)
Obs.: todas as informações para gerar os indicadores devem estar no diagrama de classe a ser apresentado a posteriori. 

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

![alt text](img/Diagrama-prioridade-requisitos.png)

A priorização dos requisitos do sistema MediTime foi estabelecida utilizando a técnica MoSCoW, estruturada em um modelo de camadas concêntricas para garantir a entrega de um Produto Mínimo Viável (MVP) focado em segurança e eficácia clínica.

1. O Núcleo Crítico (Prioridade ALTA / Must Have)
Base de Decisão: Foram selecionados para esta categoria os requisitos RF-001 a RF-006.

Lógica: O foco exclusivo é a preservação da vida e mitigação de riscos imediatos. Sem o cadastro de medicamentos (RF-002), alarmes (RF-003) e a confirmação de dose (RF-004), o sistema perde sua função primária.

Inovação de Segurança: O Botão de Pânico (RF-006) foi elevado a esta categoria para garantir que o dispositivo seja uma ferramenta de socorro completo, indo além de um simples lembrete.

2. Camada de Gestão e Monitoramento (Prioridade MÉDIA / Should Have)
Base de Decisão: Compreende os requisitos RF-007 a RF-013.

Lógica: Uma vez que a segurança imediata está garantida, o sistema escala para o suporte ao tratamento a longo prazo. O Histórico de Sinais Vitais (RF-007) e os Relatórios PDF (RF-011) transformam dados brutos em informações úteis para médicos.

Ecossistema de Cuidado: A funcionalidade de Busca e Visualização de Cuidadores (RF-009 e RF-010) entra nesta fase para estruturar a rede de apoio profissional, permitindo que a família delegue o cuidado com base em qualificações validadas.

3. Camada de Logística e Sustentabilidade (Prioridade BAIXA / Could Have)
Base de Decisão: Compreende os requisitos RF-014 a RF-017.

Lógica: Estas funcionalidades representam o refinamento da experiência e o modelo de negócio.

Otimização: Itens como Notificação de Estoque (RF-014) e Mapa de Cuidadores (RF-017) são classificados como "conveniência", pois otimizam o tempo do usuário, mas não impedem a execução do tratamento central caso não estejam presentes na primeira versão.

4. Pilar de Sustentação (Requisitos Não Funcionais - RNF)
Interdependência: A priorização define que os RNFs de ALTA prioridade (Acessibilidade, Segurança/LGPD e Modo Offline) são os pré-requisitos para os RFs de ALTA prioridade.

Exemplo: O sistema não considera o RF-003 (Alarmes) como "concluído" se ele não respeitar o RNF-001 (Acessibilidade visual para o idoso) e o RNF-003 (Funcionamento sem internet), garantindo resiliência total em situações críticas.



Com base nas Histórias de Usuário, enumere os requisitos da sua solução. Classifique esses requisitos em dois grupos:

- [Requisitos Funcionais
 (RF)](https://pt.wikipedia.org/wiki/Requisito_funcional):
 correspondem a uma funcionalidade que deve estar presente na
  plataforma (ex: cadastro de usuário).
- [Requisitos Não Funcionais
  (RNF)](https://pt.wikipedia.org/wiki/Requisito_n%C3%A3o_funcional):
  correspondem a uma característica técnica, seja de usabilidade,
  desempenho, confiabilidade, segurança ou outro (ex: suporte a
  dispositivos iOS e Android).
Lembre-se que cada requisito deve corresponder à uma e somente uma
característica alvo da sua solução. Além disso, certifique-se de que
todos os aspectos capturados nas Histórias de Usuário foram cobertos.

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |

Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)

## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Casos de Uso”.

> **Links Úteis**:
> - [Criando Casos de Uso](https://www.ibm.com/docs/pt-br/elm/6.0?topic=requirements-creating-use-cases)
> - [Como Criar Diagrama de Caso de Uso: Tutorial Passo a Passo](https://gitmind.com/pt/fazer-diagrama-de-caso-uso.html/)
> - [Lucidchart](https://www.lucidchart.com/)
> - [Astah](https://astah.net/)
> - [Diagrams](https://app.diagrams.net/)

# Matriz de Rastreabilidade

A matriz de rastreabilidade é uma ferramenta usada para facilitar a visualização dos relacionamento entre requisitos e outros artefatos ou objetos, permitindo a rastreabilidade entre os requisitos e os objetivos de negócio. 

A matriz deve contemplar todos os elementos relevantes que fazem parte do sistema, conforme a figura meramente ilustrativa apresentada a seguir.

![Exemplo de matriz de rastreabilidade](img/02-matriz-rastreabilidade.png)

> **Links Úteis**:
> - [Artigo Engenharia de Software 13 - Rastreabilidade](https://www.devmedia.com.br/artigo-engenharia-de-software-13-rastreabilidade/12822/)
> - [Verificação da rastreabilidade de requisitos usando a integração do IBM Rational RequisitePro e do IBM ClearQuest Test Manager](https://developer.ibm.com/br/tutorials/requirementstraceabilityverificationusingrrpandcctm/)
> - [IBM Engineering Lifecycle Optimization – Publishing](https://www.ibm.com/br-pt/products/engineering-lifecycle-optimization/publishing/)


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

O gerenciamento adequado de tarefas contribuirá para que o projeto alcance altos níveis de produtividade. Por isso, é fundamental que ocorra a gestão de tarefas e de pessoas, de modo que os times envolvidos no projeto possam ser facilmente gerenciados. 

![Simple Project Timeline](img/02-project-timeline.png)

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

