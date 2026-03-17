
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

Coloque  informações sobre detalhes da implementação do Scrum seguido pelo grupo. O grupo deverá fazer uso do recurso de gerenciamento de projeto oferecido pelo GitHub, que permite acompanhar o andamento do projeto, a execução das tarefas e o status de desenvolvimento da solução.
 
> **Links Úteis**:
> - [Planejamento e Gestáo Ágil de Projetos](https://pucminas.instructure.com/courses/87878/pages/unidade-2-tema-2-utilizacao-de-ferramentas-para-controle-de-versoes-de-software)
> - [Sobre quadros de projeto](https://docs.github.com/pt/issues/organizing-your-work-with-project-boards/managing-project-boards/about-project-boards)
> - [Project management, made simple](https://github.com/features/project-management/)
> - [Sobre quadros de projeto](https://docs.github.com/pt/github/managing-your-work-on-github/about-project-boards)
> - [Como criar Backlogs no Github](https://www.youtube.com/watch?v=RXEy6CFu9Hk)
> - [Tutorial Slack](https://slack.com/intl/en-br/)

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
