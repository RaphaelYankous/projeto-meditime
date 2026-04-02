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

## Wireframes (Protótipo de Alta Fidelidade)

Diferente de esboços de baixa fidelidade, optamos por apresentar os protótipos de alta fidelidade que guiaram a programação em React Native. Cada tela foi desenhada para atender aos requisitos funcionais (RF) de gestão de medicação e monitoramento.

### 1. Cadastro de Perfis e Login (RF-001, RF-002)
Responsáveis pelo primeiro contato. Permite a distinção entre Idoso, Familiar e Cuidador, com campos amplos para facilitar a digitação.

<p align="center">
  <img width="319" alt="Tela de Cadastro e Login" src="https://github.com/user-attachments/assets/39f878e1-5b16-4266-928d-157322d0882e" />
</p>

### 2. Cadastro de Medicamentos e Alarmes (RF-002, RF-003)
Interface para inserção de remédios com foto, dosagem e configuração de alarmes persistentes com função soneca.

<p align="center">
  <img width="406" height="709" alt="image" src="https://github.com/user-attachments/assets/6489b2bf-2de7-40fb-91d1-ce869daff430" />

</p>

### 3. Dashboard Principal e Confirmação (RF-003, RF-004)
Centraliza os indicadores de saúde e a timeline do dia, permitindo a confirmação rápida da ingestão da dose.

<p align="center">
  <img width="333" alt="Dashboard Principal" src="https://github.com/user-attachments/assets/558d920c-df74-4963-93fb-9dbfccfed44f" />
</p>

### 4. Rede de Apoio e Notificações (RF-005, RF-008)
Tela de gestão de familiares vinculados e interface de alertas automáticos para omissão de doses.

<p align="center">
  <img width="406" height="677" alt="image" src="https://github.com/user-attachments/assets/c2f02abe-40a9-4e57-b11f-b13b414a1427" />
</p>

### 5. Botão de Pânico e Emergências (RF-006, RF-013)
Recurso visual de alto contraste para chamadas de emergência e registro de ocorrências críticas (quedas/mal-estar).

<p align="center">
  <img width="406" height="677" alt="image" src="https://github.com/user-attachments/assets/27dd40ed-416d-4050-bf5b-54e563ae0db1" />
</p>

### 6. Histórico de Sinais Vitais e Diário (RF-007, RF-012)
Monitoramento de pressão arterial, glicemia e espaço para comentários diários sobre o status do idoso.

<p align="center">
  <img width="437" height="676" alt="image" src="https://github.com/user-attachments/assets/3c0f31d4-c4ff-4157-be31-2903319fa59a" />
</p>

### 7. Marketplace de Cuidadores e Mapa (RF-009, RF-010, RF-017)
Busca interativa de profissionais com filtros de especialidade, localização em mapa e visualização de avaliações.

<p align="center">
  <img width="436" height="688" alt="image" src="https://github.com/user-attachments/assets/1b0d778e-ea33-49d1-a6de-da8004ba2dce" />
</p>

### 8. Controle de Estoque e Insumos (RF-004, RF-014)
Interface dedicada à gestão quantitativa com avisos automáticos de baixo estoque.

<p align="center">
  <img width="350" alt="Estoque de Medicamentos" src="https://github.com/user-attachments/assets/cc531a31-d997-4570-885b-ec0d825db157" />
</p>

### 9. Relatórios e Agenda Médica (RF-011, RF-015)
Apresentação de dados analíticos para exportação em PDF e calendário de consultas agendadas.

<p align="center">
  <img width="330" alt="Relatórios e Agenda" src="https://github.com/user-attachments/assets/9c506a17-5903-42e2-8644-7fc44cfd44ce" />
</p>

### 10. Assinaturas e Modelo de Negócio (RF-016)
Tela de planos mensais para cuidadores e prestadores de serviço dentro da plataforma.

<p align="center">
  <img width="433" height="684" alt="image" src="https://github.com/user-attachments/assets/3a911a0f-361a-43d9-b7ed-1a9c9a6d8a0c" />
</p>

---

## Ferramentas Utilizadas

Para a elaboração desta interface, foram utilizadas as seguintes ferramentas:

* **Visual Studio Code:** Editor principal com extensões para React Native e Expo.
* **GitHub:** Hospedagem de código, controle de versão e gestão via Kanban (GitHub Projects).
* **Figma:** Ferramenta de prototipagem de alta fidelidade para testes de acessibilidade e cores.
* **WhatsApp:** Comunicação rápida e organização de tópicos entre a equipe.
* **Microsoft Teams:** Reuniões formais, alinhamentos técnicos e pareamento de código.
* **Expo Go:** Visualização e teste das interfaces em tempo real em dispositivos físicos (Android/iOS).
* **Excalidraw:** Desenho colaborativo de diagramas, fluxogramas e esboços técnicos.
