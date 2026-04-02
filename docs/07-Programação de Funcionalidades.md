# Documentação de Implementação - Projeto MediTime

Este documento descreve as funcionalidades implementadas, os artefatos de código, a gestão de trabalho via GitHub e o status de contribuição da equipe.

---

## 1. Implementação das Funcionalidades e Layouts

### 1.1 Tela de Cadastro / Criar Conta (RF-001)
Esta tela permite o registro de novos usuários na plataforma, permitindo a escolha entre os perfis: Idoso, Familiar e Cuidador.
<p align="center">
  <img width="319" height="677" alt="Tela de Cadastro" src="https://github.com/user-attachments/assets/c54100ca-629d-407f-96a3-a6cfa7ec0b32" />
</p>

* **Instruções de acesso:** Clique em "Criar agora" na tela de login e preencha os dados.

### 1.2 Cadastro de Medicamentos com Foto e Horário (RF-002)
Interface para inserção de medicamentos detalhando nome, dosagem, horários e captura de imagem do frasco.
<p align="center">
  <img width="406" height="709" alt="image" src="https://github.com/user-attachments/assets/7bb12080-9370-4eeb-be62-b52fb2717d4f" />

</p>

### 1.3 Alarmes Persistentes e Função Soneca (RF-003)
Sistema de alertas sonoros com interface dedicada que exige interação para silenciar ou ativar a soneca.
<p align="center">
  <img width="416" height="691" alt="image" src="https://github.com/user-attachments/assets/c4c9c683-c33c-4ebe-99c3-d754c4936203" />

</p>

### 1.4 Dashboard e Confirmação de Ingestão (RF-004)
Painel central onde o idoso visualiza os próximos remédios e realiza a confirmação simplificada da ingestão.
<p align="center">
  <img width="333" height="664" alt="Dashboard" src="https://github.com/user-attachments/assets/558d920c-df74-4963-93fb-9dbfccfed44f" />
</p>

### 1.5 Notificação de Omissão para Rede de Apoio (RF-005, RF-008)
Sistema automático que notifica familiares vinculados caso uma dose não seja confirmada no horário previsto.
<p align="center">
  <img width="324" height="672" alt="image" src="https://github.com/user-attachments/assets/fc238c5e-6c13-4fc2-b74e-ef400987ae06" />
</p>

### 1.6 Botão de Pânico e Ocorrências Críticas (RF-006, RF-013)
Interface de emergência configurável e registro de eventos críticos como quedas ou mal-estar súbito.
<p align="center">
  <img width="406" height="677" alt="image" src="https://github.com/user-attachments/assets/2cfbd96f-7c38-464d-9c59-4537373b060d" />
</p>

### 1.7 Histórico de Saúde e Sinais Vitais (RF-007, RF-012)
Registro completo de ingestão e monitoramento de sinais como pressão e glicemia, além de comentários diários.
<p align="center">
  <img width="437" height="676" alt="image" src="https://github.com/user-attachments/assets/7dc2517f-8f4e-4acc-9167-5e85f60231bd" />
</p>

### 1.8 Busca e Perfil de Cuidadores (RF-009, RF-010, RF-017)
Marketplace com mapa interativo para localização de cuidadores próximos, exibindo qualificações e filtros.
<p align="center">
  <img width="436" height="688" alt="image" src="https://github.com/user-attachments/assets/3777c265-f0f9-40fa-a529-b4e659418491" />
</p>

### 1.9 Controle de Estoque e Insumos (RF-014)
Gestão de quantidades de medicamentos com disparo de notificações para baixo estoque.
<p align="center">
  <img width="350" height="741" alt="Controle de Estoque" src="https://github.com/user-attachments/assets/cc531a31-d997-4570-885b-ec0d825db157" />
</p>

### 1.10 Relatório de Adesão em PDF (RF-011)
Visão analítica de adesão ao tratamento com funcionalidade de exportação para PDF.
<p align="center">
  <img width="330" height="673" alt="Relatório Mensal" src="https://github.com/user-attachments/assets/9c506a17-5903-42e2-8644-7fc44cfd44ce" />
</p>

* **Artefatos:** `src/screens/Reports/MonthlyReport.js`, `src/services/pdfGenerator.js`.

### 1.11 Agenda Médica e Assinaturas (RF-015, RF-016)
Registro de consultas médicas e sistema de assinatura mensal para prestadores de serviço.
<p align="center">
  <img width="433" height="684" alt="image" src="https://github.com/user-attachments/assets/57e2f05b-0505-4538-ab42-f12d79376f7e" />

</p>

---

## 2. Gestão do Trabalho (GitHub)

### 2.1 Quadro Visual Atual de Gestão (Kanban)
Utilização do **GitHub Projects** para organização das tarefas em colunas ("Backlog", "Em andamento" e "Concluído").

<p align="center">
  <img width="1200" height="680" alt="image" src="https://github.com/user-attachments/assets/42b73cd0-088b-4c51-bf5a-a6fb07f9ea7f" />
</p>

### 2.2 Status Atual das Contribuições (GitHub Insights)
Monitoramento de commits e contribuições individuais para garantir o equilíbrio das responsabilidades.

<p align="center">
  <img width="740" height="754" alt="image" src="https://github.com/user-attachments/assets/d3d9e1c3-ee56-434f-b440-a7d735800614" />
</p>

---

## 3. Comentários Adicionais sobre as Participações Individuais

| Membro | Principal Área de Atuação | Observações |
| :--- | :--- | :--- |
| **Leticoa** | UI/UX e Front-end | Responsável pelo design visual e implementação inicial dos layouts. |
| **Kelven** | Desenvolvimento Core | Alta densidade de commits focados em lógica e estrutura de dados. |
| **João** | Funcionalidades | Atuação no desenvolvimento de módulos e histórias de usuário. |
| **Julio** | Documentação Técnica | Foco na escrita de requisitos, matriz de rastreabilidade e processos. |
| **Raphael** | Gestão e Integração | Coordenação de prazos, gerenciamento de tempo e suporte ao time. |
| **Pedro** | Análise e Diagramação | Criação de Casos de Uso e modelagem de processos de negócio. |
| **Vinicius** | Gestão de Orçamento | Responsável pelas restrições e planejamento orçamentário do projeto. |
