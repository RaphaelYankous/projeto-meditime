# Documentação de Implementação - Projeto MediTime

Este documento descreve as funcionalidades implementadas, os artefatos de código, a gestão de trabalho via GitHub e o status de contribuição da equipe.

---

## 1. Implementação das Funcionalidades e Layouts

### 1.1 Tela de Cadastro / Criar Conta (RF-001)
Esta tela permite o registro de novos usuários na plataforma, permitindo a escolha entre os perfis: Idoso, Familiar e Cuidador.
<div align="center">
  <img width="371" height="816" alt="image" src="https://github.com/user-attachments/assets/cf0e3097-eb89-4587-8a26-8d8d1f052619" />
</div>

* **Instruções de acesso:** Clique em "Criar agora" na tela de login e preencha os dados.

### 1.2 Cadastro de Medicamentos com Foto e Horário (RF-002)
Interface para inserção de medicamentos detalhando nome, dosagem, horários e captura de imagem do frasco.
<div align="center">
  <img src="https://github.com/user-attachments/assets/904b8ef8-490a-40c7-aac1-38b9e3c885aa" width="200" /> &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/0a6cd540-bd9f-4652-942c-80375dbd0403" width="200" /> &nbsp;&nbsp;&nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/467bbdce-ad2d-4825-bb6f-6821399916c7" width="200" />
</div>


### 1.3 Alarmes Persistentes e Função Soneca (RF-003)
Sistema de alertas sonoros com interface dedicada que exige interação para silenciar ou ativar a soneca.
<p align="center">
  <img width="416" height="691" alt="image" src="https://github.com/user-attachments/assets/c4c9c683-c33c-4ebe-99c3-d754c4936203" />

</p>

### 1.4 Dashboard e Confirmação de Ingestão (RF-004)
Painel central onde o idoso visualiza os próximos remédios e realiza a confirmação simplificada da ingestão.
<p align="center">
  <img width="367" height="809" alt="image" src="https://github.com/user-attachments/assets/76d2f2f8-6040-44bd-99f8-2e818e8ff025" />
</p>

### 1.5 Notificação de Omissão para Rede de Apoio (RF-005, RF-008)
Sistema automático que notifica familiares vinculados caso uma dose não seja confirmada no horário previsto.
<p align="center">
  <img width="324" height="672" alt="image" src="https://github.com/user-attachments/assets/fc238c5e-6c13-4fc2-b74e-ef400987ae06" />
</p>

### 1.6 Botão de Pânico e Ocorrências Críticas (RF-006, RF-013)
Interface de emergência configurável e registro de eventos críticos como quedas ou mal-estar súbito.
<p align="center">
  <img width="372" height="815" alt="image" src="https://github.com/user-attachments/assets/bb0daab9-0f85-450e-8f4a-be4b6e9f7dca" />
</p>

### 1.7 Histórico de Saúde e Sinais Vitais (RF-007, RF-012)
Registro completo de ingestão e monitoramento de sinais como pressão e glicemia, além de comentários diários.
<div align="center">
  <img  src="https://github.com/user-attachments/assets/39e47295-bd3e-4857-9442-c6b165de759c" width="200" /> &nbsp;&nbsp;&nbsp;&nbsp;
  <img  src="https://github.com/user-attachments/assets/21ebfe82-aba7-4a76-b203-e6a9a305fcae" width="200" /> &nbsp;&nbsp;&nbsp;&nbsp;
</div>

### 1.8 Busca e Perfil de Cuidadores (RF-009, RF-010, RF-017)
Marketplace com mapa interativo para localização de cuidadores próximos, exibindo qualificações e filtros.
<div align="center">
<img width="368" height="812" alt="image" src="https://github.com/user-attachments/assets/9c517ebf-2336-47de-b2e3-7370208638f8" />
</div>

### 1.9 Controle de Estoque e Insumos (RF-014)
Gestão de quantidades de medicamentos com disparo de notificações para baixo estoque.
<p align="center">
  <img width="350" height="741" alt="Controle de Estoque" src="https://github.com/user-attachments/assets/cc531a31-d997-4570-885b-ec0d825db157" />
</p>


### 1.10 Agenda Médica e Assinaturas (RF-015, RF-016)
Registro de consultas médicas e sistema de assinatura mensal para prestadores de serviço.
<p align="center">
  <img width="433" height="684" alt="image" src="https://github.com/user-attachments/assets/57e2f05b-0505-4538-ab42-f12d79376f7e" />

</p>

---

## 2. Gestão do Trabalho (GitHub)

### 2.1 Quadro Visual Atual de Gestão (Kanban)
Utilização do **GitHub Projects** para organização de tarefas em colunas (Product Backlog, Sprint Backlog, To Do, Em Andamento, Em Revisão, Concluído).

<p align="center">
  <img width="1787" height="373" alt="image" src="https://github.com/user-attachments/assets/d9f2307e-50a3-44c4-b823-6b3143c9e2ab" />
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
| **Leticia** | UI/UX e Front-end | Responsável pelo design visual e implementação inicial dos layouts. |
| **Kelven** | Desenvolvimento Core | Alta densidade de commits focados em lógica e estrutura de dados. |
| **João** | Funcionalidades | Atuação no desenvolvimento de módulos e histórias de usuário. |
| **Julio** | Documentação Técnica | Foco na escrita de requisitos, matriz de rastreabilidade e processos. |
| **Raphael** | Gestão e Integração | Coordenação de prazos, gerenciamento de tempo e suporte ao time. |
| **Pedro** | Análise e Diagramação | Criação de Casos de Uso e modelagem de processos de negócio. |
| **Vinicius** | Gestão de Orçamento | Responsável pelas restrições e planejamento orçamentário do projeto. |
