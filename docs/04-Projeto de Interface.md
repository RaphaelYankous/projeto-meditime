
# Projeto de Interface

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

Visão geral da interação do usuário pelas telas do sistema e protótipo interativo das telas com as funcionalidades que fazem parte do sistema (wireframes).

 Apresente as principais interfaces da plataforma. Discuta como ela foi elaborada de forma a atender os requisitos funcionais, não funcionais e histórias de usuário abordados nas <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a>.

## Diagrama de Fluxo

O diagrama apresenta o estudo do fluxo de interação do usuário com o sistema interativo e  muitas vezes sem a necessidade do desenho do design das telas da interface. Isso permite que o design das interações seja bem planejado e gere impacto na qualidade no design do wireframe interativo que será desenvolvido logo em seguida.

O diagrama de fluxo pode ser desenvolvido com “boxes” que possuem internamente a indicação dos principais elementos de interface - tais como menus e acessos - e funcionalidades, tais como editar, pesquisar, filtrar, configurar - e a conexão entre esses boxes a partir do processo de interação. Você pode ver mais explicações e exemplos https://www.lucidchart.com/blog/how-to-make-a-user-flow-diagram.

![Exemplo de Diagrama de Fluxo](img/diagramafluxo2.jpg)

As referências abaixo irão auxiliá-lo na geração do artefato “Diagramas de Fluxo”.

> **Links Úteis**:
> - [Fluxograma online: seis sites para fazer gráfico sem instalar nada | Produtividade | TechTudo](https://www.techtudo.com.br/listas/2019/03/fluxograma-online-seis-sites-para-fazer-grafico-sem-instalar-nada.ghtml)

## Wireframes

# Projeto de Interface

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

O projeto de interface do **MediTime** foi elaborado com foco na simplicidade e acessibilidade, considerando o público-alvo de idosos e seus cuidadores. A interface busca transmitir tranquilidade e clareza, utilizando uma paleta de cores sóbria e elementos visuais intuitivos.

## Diagrama de Fluxo

O diagrama abaixo descreve o fluxo de interação do usuário, desde o acesso inicial até a gestão de saúde. O fluxo foi planejado para reduzir a carga cognitiva, permitindo que tarefas críticas (como confirmar medicação) sejam feitas com poucos cliques.

<p align="center">
  <img src="https://via.placeholder.com/700x400?text=CLIQUE+AQUI+PARA+SUBIR+O+DIAGRAMA+DE+FLUXO" width="700" alt="Diagrama de Fluxo MediTime" />
  <br><em>Figura 1: Fluxo de navegação do usuário no aplicativo.</em>
</p>

---

## Wireframes (Protótipo de Alta Fidelidade)

Diferente de esboços de baixa fidelidade, optamos por apresentar os protótipos de alta fidelidade que guiaram a programação em React Native. Cada tela foi desenhada para atender aos requisitos funcionais (RF) de gestão de medicação e monitoramento.

### 1. Tela de Cadastro e Login (RF-001 e RF-002)
Responsáveis pelo primeiro contato do usuário. O design utiliza campos amplos e feedback visual claro para evitar erros de digitação.

<p align="center">
  <img width="319" alt="Tela de Login" src="https://github.com/user-attachments/assets/39f878e1-5b16-4266-928d-157322d0882e" />
</p>

### 2. Dashboard Principal (RF-003)
O "Santuário Digital" que centraliza os indicadores de Equilíbrio, Foco e Repouso, além da timeline de atividades do dia.

<p align="center">
  <img width="333" alt="Dashboard Principal" src="https://github.com/user-attachments/assets/558d920c-df74-4963-93fb-9dbfccfed44f" />
</p>

### 3. Controle de Estoque de Medicamentos (RF-004)
Interface dedicada à gestão quantitativa. Permite visualizar rapidamente quais medicamentos precisam de reposição imediata.

<p align="center">
  <img width="350" alt="Estoque de Medicamentos" src="https://github.com/user-attachments/assets/cc531a31-d997-4570-885b-ec0d825db157" />
</p>

### 4. Relatório Mensal de Consumo (RF-005)
Apresenta dados analíticos através de gráficos, facilitando o compartilhamento de informações com profissionais de saúde.

<p align="center">
  <img width="330" alt="Relatório Mensal" src="https://github.com/user-attachments/assets/9c506a17-5903-42e2-8644-7fc44cfd44ce" />
</p>

---

## Ferramentas Utilizadas

Para a elaboração desta interface, foram utilizadas as seguintes ferramentas:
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
