
# Metodologia

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

Descreva aqui a metodologia de trabalho do grupo para atacar o problema. Definições sobre os ambiente de trabalho utilizados pela  equipe para desenvolver o projeto. Abrange a relação de ambientes utilizados, a estrutura para gestão do código fonte, além da definição do processo e ferramenta através dos quais a equipe se organiza (Gestão de Times).

## Relação de Ambientes de Trabalho

Os artefatos do projeto serão desenvolvidos utilizando **React Native** como framework principal para a construção da aplicação móvel. Os testes e validações serão realizados em dispositivos móveis físicos e emuladores. A tabela abaixo apresenta os ambientes de trabalho e suas respectivas plataformas:

| Ambiente | Plataforma | Link de Acesso |
|---------------|----------------------------------------------|----------------|
| Design e Prototipação | (A ser definido) |  |
| Documentação do Projeto | Github | https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t1-meditime |
| Repositório do Código Fonte | Github | https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-1-e3-proj-mov-t1-meditime/tree/main/src |
| Gerenciamento de Tarefas do Projeto | GitHub Projects | https://github.com/orgs/ICEI-PUC-Minas-PMV-ADS/projects/2580 |
| Hospedagem | (A ser definido) |  |

Durante o desenvolvimento, utilizaremos **Expo** para facilitar a criação e teste da aplicação, permitindo a execução em dispositivos físicos por meio do aplicativo **Expo Go**. Além disso, os emuladores serão utilizados para validação do funcionamento da aplicação em diferentes cenários.

## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o
[Git](https://git-scm.com/), sendo que o [Github](https://github.com)
foi utilizado para hospedagem do repositório.

O projeto segue a seguinte convenção para o nome de branches:

- `main`: versão estável já testada do software
- `unstable`: versão já testada do software, porém instável
- `testing`: versão em testes do software
- `dev`: versão de desenvolvimento do software

Quanto à gerência de issues, o projeto adota a seguinte convenção para
etiquetas:

- `épico`: iniciativa macro e complexa que precisava ser dividida em histórias ou tarefas menores
- `bug`: uma funcionalidade encontra-se com problemas
- `documentação`: melhorias ou acréscimos à documentação
- `história`: uma nova funcionalidade precisa ser introduzida
- `infra`: configurações de ambiente, repositório, controle de versão, pipeline e hospedagem.
- `código`: desenvolvimento de código, layout e componentes
- `design`: criação de wireframes, protótipos e fluxo de navegação


Gestão de Projeto e Configuração

A organização e o monitoramento das atividades são realizados de forma nativa e integrada através do GitHub Projects. Essa escolha estratégica permite que a gerência de demandas esteja diretamente conectada ao código-fonte e às discussões técnicas dentro do mesmo ecossistema.

1. Fluxo de Trabalho e Versionamento:
A configuração do projeto foi estabelecida em um repositório centralizado no GitHub, onde a gerência de ramificações (branches) segue um fluxo estruturado para garantir a integridade da branch main. Mudanças são integradas via Pull Requests, permitindo a revisão de código antes do merge final. Para o controle de versões, o grupo utiliza tags baseadas em marcos temporais que coincidem com as entregas das etapas do semestre letivo.

2. Gerência de Issues e Kanban:
As tarefas são gerenciadas através de issues integradas ao GitHub Projects, permitindo o rastreio desde a identificação da necessidade até sua conclusão. O quadro Kanban do projeto organiza as atividades em seis colunas principais: Product Backlog, Sprint Backlog, To Do, Em Andamento, Em Revisão, Concluído. A descrição detalhada de cada coluna se encontra no tópico [Processo](#processo). 

## Gerenciamento de Projeto

### Divisão de Papéis

O projeto **MediTime** é conduzido sob a égide das **Metodologias Ágeis**, utilizando o framework **Scrum** como base para a definição do processo de desenvolvimento. Essa escolha visa garantir entregas incrementais, adaptabilidade a mudanças e uma comunicação fluida entre os membros.

1. Divisão de Papéis (Scrum Roles)

A equipe está organizada de forma a cobrir as frentes estratégicas e técnicas do projeto, com a seguinte distribuição de responsabilidades:

| Papel | Responsável |
| :--- | :--- |
| **Scrum Master** | Pedro Ivo Dias Ferreira da Silva |
| **Product Owner** | João Pedro Lopes da Silva |
| **Equipe de Design** | João Pedro Lopes da Silva, Julio de Oliveira Nascimento, Raphael Yankous Machado Clemente |

2. Equipe de Desenvolvimento (Development Team)

A equipe de desenvolvimento é multidisciplinar, atuando na implementação técnica e na construção da solução:

* João Pedro Lopes da Silva
* Julio de Oliveira Nascimento
* Kelven Rodrigues da Silva
* Leticia Beatriz da Silva
* Pedro Ivo Dias Ferreira da Silva
* Raphael Yankous Machado Clemente
* Vinícius Claret Nunes

---

> **Nota de Processo:** Conforme evidenciado no quadro Kanban do projeto, a **"Divisão de Papéis" (#53)** e a definição do **"Processo" (#56)** são atividades monitoradas continuamente para assegurar que a execução técnica esteja alinhada às expectativas do Product Owner e aos prazos estabelecidos pelo Scrum Master.

### Processo

Processo de Trabalho e Gestão de Configuração

A equipe utiliza o ecossistema nativo do **GitHub** para centralizar a gestão do ciclo de vida de desenvolvimento, garantindo rastreabilidade e integração direta entre o planejamento e o código-fonte.

1. Gestão de Projeto (GitHub Projects)
O monitoramento das atividades é realizado através de um quadro **Kanban** estruturado no **GitHub Projects**. Este fluxo permite uma visão clara do progresso das tarefas, divididas em quatro estágios principais:

* **Product Backlog:** Lista de todos os artefatos e funcionalidades planejadas para os ciclos de trabalho futuros.
* **Sprint Backlog:** Épicos ou histórias prioritárias selecionadas para o ciclo de trabalho atual.
* **To Do:** Tarefas refinadas e com critérios de aceite claros, prontas para serem desenvolvidas.
* **Em andamento:** Tarefas em execução pelos membros da equipe.
* **Em revisão:** Tarefas que estão sendo revisadas pela equipe, por meio de pull requests e testes.
* **Concluído:** Itens finalizados e revisados que atendem aos critérios de pronto.

2. Gestão de Configuração e Versionamento
Para garantir a integridade do projeto, seguimos um fluxo de trabalho estruturado:

| Recurso | Descrição |
| :--- | :--- |
| **Repositório Central** | Hospedado no GitHub para controle de versão distribuído. |
| **Branches** | Fluxo de trabalho com ramificações específicas, protegendo a branch `main`. |
| **Pull Requests** | Todas as mudanças passam por revisão de código antes da integração final. |
| **Tags / Milestones** | Utilização de marcos temporais vinculados às entregas das etapas do semestre letivo. |
| **Issues** | Cada tarefa do Kanban está vinculada a uma *Issue* específica, com responsáveis e prazos definidos. |

3. Ferramentas de Comunicação e Colaboração
As decisões técnicas e discussões de requisitos ocorrem de forma integrada às *Issues* e *Pull Requests*, assegurando que todo o histórico de decisões do grupo esteja documentado no próprio repositório.

### Ferramentas

As ferramentas que iremos utilizar no desenvolvimento do projeto MediTime foram selecionadas para garantir a máxima integração entre o código, o design e a comunicação da equipe:

* **Visual Studio Code:** Escolhido como editor de código principal por possuir integração nativa com o sistema de versionamento Git e oferecer extensões indispensáveis para o desenvolvimento com React Native e Expo.
* **GitHub:** Utilizado como plataforma de hospedagem de código, organização kanbam e controle de versão. Sua escolha justifica-se pela facilidade de trabalho colaborativo em equipe e pela integração com ferramentas de automação e gerenciamento de tarefas (GitHub Projects).
* **Figma:** Ferramenta de desenho de tela e prototipagem de alta fidelidade. Foi selecionada por captar com precisão as necessidades de acessibilidade da nossa solução, permitindo testes visuais de contraste e escala antes da codificação.
- **WhatsApp**  
  Utilizado para conversas rápidas e organização de tópicos relacionados ao projeto (Frontend, Backend, Documentação e reuniões).  
  Também é o canal escolhido para chamadas de voz em atividades de pareamento de código.  
* **Microsoft Teams**  
  Destinado às reuniões formais e alinhamentos mais estruturados, garantindo registro e organização das discussões técnicas.  
* **Expo Go:** Ferramenta fundamental para o teste da solução em tempo real. Foi selecionada por permitir que todos os membros da equipe visualizem as telas diretamente em dispositivos físicos Android e iOS sem a necessidade de emuladores pesados.
* **Excalidraw**  
  Ferramenta online de desenho colaborativo, simples e intuitiva, que permite criar diagramas e esboços técnicos de forma visual.  
  Destaca-se pela praticidade e pelo estilo de diagramas mais livres e criativos.  
