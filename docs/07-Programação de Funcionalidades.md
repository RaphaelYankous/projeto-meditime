Este documento descreve as funcionalidades implementadas, os artefatos de código, a gestão de trabalho via GitHub e o status de contribuição da equipe.

---

## 1. Implementação das Funcionalidades e Layouts

### 1.1 Tela de Cadastro / Criar Conta (RF-001)
Esta tela permite o registro de novos usuários na plataforma.
<p align="center">
  <img width="319" height="677" alt="Tela de Cadastro" src="https://github.com/user-attachments/assets/c54100ca-629d-407f-96a3-a6cfa7ec0b32" />
</p>

* **Artefatos:** `src/screens/Register/index.js`, `src/services/authService.js`.
* **Instruções de acesso:** Clique em "Criar agora" na tela de login e preencha os dados.

### 1.2 Tela de Login / Acessar Conta (RF-002)
Ponto de autenticação para acesso ao sistema.
<p align="center">
  <img width="343" height="664" alt="Tela de Login" src="https://github.com/user-attachments/assets/39f878e1-5b16-4266-928d-157322d0882e" />
</p>

* **Artefatos:** `src/screens/Login/index.js`, `src/context/AuthContext.js`.
* **Instruções de acesso:** Informe e-mail/senha e clique em "Acessar Conta".

### 1.3 Dashboard Principal (RF-003)
Painel central com métricas e resumo diário.
<p align="center">
  <img width="333" height="664" alt="Dashboard" src="https://github.com/user-attachments/assets/558d920c-df74-4963-93fb-9dbfccfed44f" />
</p>

* **Artefatos:** `src/screens/Dashboard/index.js`, `src/components/HealthCards.js`.

### 1.4 Controle de Estoque de Medicamentos (RF-004)
Gestão de quantidades para evitar falta de remédios.
<p align="center">
  <img width="350" height="741" alt="Controle de Estoque" src="https://github.com/user-attachments/assets/cc531a31-d997-4570-885b-ec0d825db157" />
</p>

* **Artefatos:** `src/screens/Inventory/index.js`, `src/services/storageService.js`.

### 1.5 Relatório Mensal de Medicamentos (RF-005)
Visão analítica de aderência ao tratamento.
<p align="center">
  <img width="330" height="673" alt="Relatório Mensal" src="https://github.com/user-attachments/assets/9c506a17-5903-42e2-8644-7fc44cfd44ce" />
</p>

* **Artefatos:** `src/screens/Reports/MonthlyReport.js`, `src/components/ConsumptionChart.js`.

---

## 2. Gestão do Trabalho (GitHub)

Nesta seção, apresentamos a metodologia e as ferramentas utilizadas para a coordenação das atividades e o acompanhamento da produtividade da equipe durante o desenvolvimento do projeto MediTime.

### 2.1 Quadro Visual Atual de Gestão (Kanban)

Para a organização das tarefas, o grupo utiliza o **GitHub Projects** configurado no modelo Kanban. Este quadro visual permite a rastreabilidade de cada requisito, desde o seu planejamento no backlog até a conclusão definitiva. A segregação em colunas ("Backlog", "Em andamento" e "Concluído") facilita a identificação de gargalos e garante que o cronograma do semestre seja cumprido.

<p align="center">
  <img width="1200" height="680" alt="image" src="https://github.com/user-attachments/assets/42b73cd0-088b-4c51-bf5a-a6fb07f9ea7f" />
</p>

<p align="center">
<img width="1198" height="699" alt="image" src="https://github.com/user-attachments/assets/9423c295-faeb-4ff9-9a3b-e3a0fff7ecb7" />
</p>

### 2.2 Status Atual das Contribuições (GitHub Insights)

A produtividade e o engajamento dos membros do time são monitorados através do **GitHub Insights (Contributors)**. O gráfico abaixo apresenta o registro de *commits*, adições e deleções de código por integrante. Esse monitoramento é essencial para validar a participação individual na construção dos artefatos da solução e garantir uma distribuição equilibrada das responsabilidades técnicas.

<p align="center">
  <img width="740" height="754" alt="image" src="https://github.com/user-attachments/assets/d3d9e1c3-ee56-434f-b440-a7d735800614" />
</p>

---

### 3. Comentários Adicionais sobre as Participações Individuais

Abaixo, descrevemos de forma resumida a atuação de cada membro com base nos dados extraídos das ferramentas de gestão:

| Membro | Principal Área de Atuação | Observações |
| :--- | :--- | :--- |
| **Leticoa** | UI/UX e Front-end | Responsável pelo design visual e implementação inicial dos layouts. |
| **Kelven** | Desenvolvimento Core | Alta densidade de commits focados em lógica e estrutura de dados. |
| **João** | Funcionalidades | Atuação no desenvolvimento de módulos e histórias de usuário. |
| **Julio** | Documentação Técnica | Foco na escrita de requisitos, matriz de rastreabilidade e processos. |
| **Raphael** | Gestão e Integração | Coordenação de prazos, gerenciamento de tempo e suporte ao time. |
| **Pedro** | Análise e Diagramação | Criação de Casos de Uso e modelagem de processos de negócio. |
| **Vinicius** | Gestão de Orçamento | Responsável pelas restrições e planejamento orçamentário do projeto. |
