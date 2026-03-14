
# Metodologia

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

Descreva aqui a metodologia de trabalho do grupo para atacar o problema. Definições sobre os ambiente de trabalho utilizados pela  equipe para desenvolver o projeto. Abrange a relação de ambientes utilizados, a estrutura para gestão do código fonte, além da definição do processo e ferramenta através dos quais a equipe se organiza (Gestão de Times).

## Relação de Ambientes de Trabalho

Os artefatos do projeto são desenvolvidos a partir de diversas plataformas e a relação dos ambientes com seu respectivo propósito deverá ser apresentada em uma tabela que especifica que detalha Ambiente, Plataforma e Link de Acesso. 
Nota: Vide documento modelo do estudo de caso "Portal de Notícias" e defina também os ambientes e frameworks que serão utilizados no desenvolvimento de aplicações móveis.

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

- `documentation`: melhorias ou acréscimos à documentação
- `bug`: uma funcionalidade encontra-se com problemas
- `enhancement`: uma funcionalidade precisa ser melhorada
- `feature`: uma nova funcionalidade precisa ser introduzida

Discuta como a configuração do projeto foi feita na ferramenta de versionamento escolhida. Exponha como a gerência de tags, merges, commits e branchs é realizada. Discuta como a gerência de issues foi realizada.

> **Links Úteis**:
> - [Microfundamento: Gerência de Configuração](https://pucminas.instructure.com/courses/87878/)
> - [Tutorial GitHub](https://guides.github.com/activities/hello-world/)
> - [Git e Github](https://www.youtube.com/playlist?list=PLHz_AreHm4dm7ZULPAmadvNhH6vk9oNZA)
>  - [Comparando fluxos de trabalho](https://www.atlassian.com/br/git/tutorials/comparing-workflows)
> - [Understanding the GitHub flow](https://guides.github.com/introduction/flow/)
> - [The gitflow workflow - in less than 5 mins](https://www.youtube.com/watch?v=1SXpE08hvGs)

## Gerenciamento de Projeto

### Divisão de Papéis

Apresente a divisão de papéis entre os membros do grupo.

Exemplificação: A equipe utiliza metodologias ágeis, tendo escolhido o Scrum como base para definição do processo de desenvolvimento. A equipe está organizada da seguinte maneira:
- Scrum Master: Felipe Domingos;
- Product Owner: Rommel Carneiro;
- Equipe de Desenvolvimento: Pedro Penna, Pedro Ivo, Rodrigo Richard;
- Equipe de Design: Simone Nogueira.

> **Links Úteis**:
> - [11 Passos Essenciais para Implantar Scrum no seu Projeto](https://mindmaster.com.br/scrum-11-passos/)
> - [Scrum em 9 minutos](https://www.youtube.com/watch?v=XfvQWnRgxG0)
> - [Os papéis do Scrum e a verdade sobre cargos nessa técnica](https://www.atlassian.com/br/agile/scrum/roles)

### Processo

Processo de Trabalho e Gestão de Configuração

A equipe utiliza o ecossistema nativo do **GitHub** para centralizar a gestão do ciclo de vida de desenvolvimento, garantindo rastreabilidade e integração direta entre o planejamento e o código-fonte.

1. Gestão de Projeto (GitHub Projects)
O monitoramento das atividades é realizado através de um quadro **Kanban** estruturado no **GitHub Projects**. Este fluxo permite uma visão clara do progresso das tarefas, divididas em quatro estágios principais:

* **Backlog:** Lista de todos os artefatos e funcionalidades planejadas que aguardam o início do desenvolvimento, como o *Modelo Físico do Banco de Dados (#60)* e *Wireframes (#47)*.
* **Sprint:** Tarefas prioritárias selecionadas para o ciclo de trabalho atual, focando no refinamento da metodologia (ex: *Modelagem do processo de negócio #9*).
* **Em andamento:** Atividades em execução pelos membros da equipe, como a definição de *Tecnologias Utilizadas (#58)*, *Divisão de Papéis (#53)* e o detalhamento do *Processo (#56)*.
* **Concluído:** Itens finalizados e revisados que atendem aos critérios de pronto, incluindo a *Introdução (#6)*, *Objetivos (#3)* e *Justificativa (#4)*.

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

As ferramentas empregadas no projeto são:

- Editor de código.
- Ferramentas de comunicação
- Ferramentas de desenho de tela (_wireframing_)

O editor de código foi escolhido porque ele possui uma integração com o sistema de versão. As ferramentas de comunicação utilizadas possuem integração semelhante e por isso foram selecionadas. Por fim, para criar diagramas utilizamos essa ferramenta por melhor captar as necessidades da nossa solução.

Liste quais ferramentas foram empregadas no desenvolvimento do projeto, justificando a escolha delas, sempre que possível.
 
> **Possíveis Ferramentas que auxiliarão no gerenciamento**: 
> - [Slack](https://slack.com/)
> - [Github](https://github.com/)
