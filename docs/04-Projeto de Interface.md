# Projeto de Interface

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

Visão geral da interação do usuário pelas telas do sistema e protótipo interativo das telas com as funcionalidades que fazem parte do sistema (wireframes).

 Apresente as principais interfaces da plataforma. Discuta como ela foi elaborada de forma a atender os requisitos funcionais, não funcionais e histórias de usuário abordados nas <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a>.

## Diagrama de Fluxo
[Clique aqui](https://app.diagrams.net/#G1Mqj8nGATYJVSz0XWpIm-o3nMGwWTVMge#%7B%22pageId%22%3A%22RVxhUqNTUKEg55Vz67Zu%22%7D) para acessar o arquivo.

<img width="2971" height="1608" alt="FluxogramaMediTime" src="https://github.com/user-attachments/assets/61f6c7f8-1285-41d6-9e93-9a43e2cd8a5e" />


## Wireframes (Protótipo de Alta Fidelidade)

Diferente de esboços de baixa fidelidade, optamos por apresentar os protótipos de alta fidelidade que guiaram a programação em React Native. Cada tela foi desenhada para atender aos requisitos funcionais (RF) de gestão de medicação e monitoramento.

### 1. Cadastro de Perfis e Login (RF-001, RF-002)
Responsáveis pelo primeiro contato. Permite a distinção entre Idoso, Familiar e Cuidador, com campos amplos para facilitar a digitação.

<p align="center">
  <img width="416" height="897" alt="image" src="https://github.com/user-attachments/assets/3dc32deb-f58c-40fe-bccc-975ed9689db8" />
  <img width="417" height="880" alt="image" src="https://github.com/user-attachments/assets/31f3822f-27cf-4c0a-93d3-6810921630f5" />
  <img width="419" height="883" alt="image" src="https://github.com/user-attachments/assets/867face2-2ce7-46b5-98d7-b503e4d278b9" />
</p>

### 2. Cadastro de Medicamentos e Alarmes (RF-002, RF-003)
Interface para inserção de remédios com foto, dosagem e configuração de alarmes persistentes com função soneca.

<p align="center">
  <img width="418" height="878" alt="image" src="https://github.com/user-attachments/assets/f9ab8f4b-9e99-4efc-8f26-b9d7ee21a935" />
  <img width="419" height="880" alt="image" src="https://github.com/user-attachments/assets/fa4f1d5e-3e60-4433-a296-b86b65419ca9" />
</p>

### 3. Dashboard Principal e Confirmação (RF-003, RF-004)
Centraliza os indicadores de saúde e a timeline do dia, permitindo a confirmação rápida da ingestão da dose.

<p align="center">
  <img width="419" height="879" alt="image" src="https://github.com/user-attachments/assets/963d2e3f-905e-44c6-bf3d-485420af4bf7" />
</p>

### 4. Rede de Apoio e Notificações (RF-005, RF-008)
Tela de gestão de familiares vinculados e interface de alertas automáticos para omissão de doses.

<p align="center">
  <img width="324" height="672" alt="image" src="https://github.com/user-attachments/assets/60c8b235-bc3e-4bf7-b8b9-0a0b5bbfe7bf" />
</p>

### 5. Botão de Pânico e Emergências (RF-006, RF-013)
Recurso visual de alto contraste para chamadas de emergência e registro de ocorrências críticas (quedas/mal-estar).

<p align="center">
  <img width="418" height="894" alt="image" src="https://github.com/user-attachments/assets/83ea5d9c-ce56-4d42-acd1-449a80d017c6" />
</p>

### 6. Histórico de Sinais Vitais e Diário (RF-007, RF-012)
Monitoramento de pressão arterial, glicemia e espaço para comentários diários sobre o status do idoso.

<p align="center">
  <img width="412" height="893" alt="image" src="https://github.com/user-attachments/assets/a259e4ba-dec4-4dcf-9525-035b215b7b78" />
  <img width="418" height="876" alt="image" src="https://github.com/user-attachments/assets/ee345758-3d56-4a92-a10e-55585cc47fbc" />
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
  <img width="414" height="890" alt="image" src="https://github.com/user-attachments/assets/e19ca85c-cf99-4b87-962b-1e713db7da4f" />
</p>

### 10. Assinaturas e Modelo de Negócio (RF-016)
Tela de planos mensais para cuidadores e prestadores de serviço dentro da plataforma.

<p align="center">
  <img width="433" height="684" alt="image" src="https://github.com/user-attachments/assets/3a911a0f-361a-43d9-b7ed-1a9c9a6d8a0c" />
</p>

