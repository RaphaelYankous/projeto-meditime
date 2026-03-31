# Programação de Funcionalidades (App MediTime)

Este documento descreve as principais funcionalidades implementadas no aplicativo MediTime, relacionando os requisitos funcionais aos seus respectivos artefatos de código, estruturas de dados e instruções de acesso.

---

### 1. Tela de Cadastro / Criar Conta (RF-001)

Esta tela permite que novos usuários (idosos ou cuidadores) se registrem na plataforma MediTime para iniciar o acompanhamento de suas metas de saúde.

**Exemplo da tela de cadastro:**

<p align="center">
<img width="319" height="677" alt="Dashboard Principal MediTime" src="https://github.com/user-attachments/assets/c54100ca-629d-407f-96a3-a6cfa7ec0b32" />
</p>

#### Requisito atendido
**RF-001:** O aplicativo deve permitir ao usuário realizar o cadastro de uma nova conta fornecendo nome, e-mail e senha.

#### Artefatos da funcionalidade
* `src/screens/Register/index.js`: Interface de captura de dados e lógica de criação de conta.
* `src/screens/Register/styles.js`: Estilização visual dos formulários e botões de ação.
* `src/services/authService.js`: Integração com o serviço de autenticação (Firebase/API).

#### Instruções de acesso
1. Na tela inicial de login, clique no link **"Criar agora"** localizado no rodapé.
2. Preencha os campos obrigatórios (Nome, E-mail e Senha).
3. Clique no botão de confirmação para registrar os dados e ser redirecionado ao Login.

---

### 2. Tela de Login / Acessar Conta (RF-002)

O ponto de entrada para usuários autenticarem seu perfil. No React Native, utilizamos persistência de dados para evitar logins repetitivos.

**Exemplo da tela de login:**

<p align="center">
<img width="343" height="664" alt="image" src="https://github.com/user-attachments/assets/39f878e1-5b16-4266-928d-157322d0882e" />
</p>

#### Requisito atendido
**RF-002:** O aplicativo deve permitir ao usuário realizar a autenticação em sua conta através de e-mail e senha cadastrados previamente.

#### Artefatos da funcionalidade
* `src/screens/Login/index.js`: Estrutura JSX e lógica de estado da tela de autenticação.
* `src/context/AuthContext.js`: Gerenciamento do estado global de login e armazenamento do Token JWT.
* `src/services/api.js`: Camada de comunicação com o servidor.

#### Instruções de acesso
1. Certifique-se de ter o aplicativo **Expo Go** instalado.
2. Na tela de **Acessar Conta**, insira o e-mail e senha cadastrados no passo anterior.
3. Clique em **"Acessar Conta →"** para entrar no sistema.

---

### 3. Dashboard Principal (RF-003)

Painel central que consolida as métricas de bem-estar e os próximos horários de medicação em uma visão rápida ("At-a-glance").

**Exemplo da tela de Dashboard:**
<p align="center">
<img width="333" height="664" alt="image" src="https://github.com/user-attachments/assets/558d920c-df74-4963-93fb-9dbfccfed44f" />
</p>

#### Requisito atendido
**RF-003:** O aplicativo deve apresentar um painel de controle com o resumo das atividades diárias e alertas de saúde.

#### Artefatos da funcionalidade
* `src/screens/Dashboard/index.js`: Componente principal que organiza os widgets de saúde.
* `src/components/HealthCards.js`: Componentes visuais para os indicadores de Equilíbrio, Foco e Repouso.

#### Instruções de acesso
1. Após o Login, o usuário é direcionado automaticamente para esta tela (Home).
2. Visualize os indicadores de desempenho no topo e os lembretes de medicação abaixo.

---

### 4. Controle de Estoque de Medicamentos (RF-004)

Módulo de gestão que monitora a quantidade física de remédios disponíveis, prevenindo a falta de medicação para o idoso.

**Exemplo da tela de estoque:**

<p align="center">
<img width="350" height="741" alt="image" src="https://github.com/user-attachments/assets/cc531a31-d997-4570-885b-ec0d825db157" />
</p>

#### Requisito atendido
**RF-004:** O sistema deve permitir o controle de estoque de medicamentos, alertando sobre a necessidade de reposição.

#### Artefatos da funcionalidade
* `src/screens/Inventory/index.js`: Listagem dinâmica de medicamentos e saldos.
* `src/services/storageService.js`: Lógica que subtrai 1 unidade do estoque sempre que uma dose é confirmada.

#### Instruções de acesso
1. Utilize o menu de navegação inferior e selecione o ícone de **"Estoque"**.
2. Verifique a lista de medicamentos e suas respectivas quantidades em tempo real.

---

### 5. Relatório Mensal de Medicamentos (RF-005)

Relatório analítico gerado para que médicos ou familiares possam auditar se o idoso está seguindo o tratamento corretamente.

**Exemplo da tela de relatório:**

<p align="center">
<img width="330" height="673" alt="image" src="https://github.com/user-attachments/assets/9c506a17-5903-42e2-8644-7fc44cfd44ce" />
</p>

#### Requisito atendido
**RF-005:** O aplicativo deve gerar um relatório mensal de consumo de medicamentos pelo idoso por meio de seu ID de usuário.

#### Artefatos da funcionalidade
* `src/screens/Reports/MonthlyReport.js`: Tela que processa e exibe o histórico mensal.
* `src/components/ConsumptionChart.js`: Gráfico visual de aderência ao tratamento.

#### Estruturas de Dados Utilizadas
* **Logs de Consumo (JSON):** Objeto contendo data, hora, ID do remédio e status (Tomado/Atrasado).
* **ID do Usuário:** Chave utilizada para filtrar os logs específicos do idoso logado.

#### Instruções de acesso
1. Acesse o menu lateral ou perfil e escolha **"Relatórios"**.
2. Selecione o mês desejado para visualizar o gráfico e a lista de doses administradas.

---

## Indicadores de Desempenho e Metas (Negócio)

Para medir o sucesso do processo de negócio do MediTime, definimos os seguintes KPIs (Key Performance Indicators):

| Indicador | Descrição | Meta |
| :--- | :--- | :--- |
| **Taxa de Aderência** | % de remédios tomados no horário correto. | > 90% ao mês |
| **Ruptura de Estoque** | Medicamentos que chegaram a zero sem reposição. | 0 (Zero) |
| **Tempo de Resposta** | Tempo entre o alerta do app e a confirmação. | < 10 minutos |
| **Engajamento** | Quantidade de dias que o app foi aberto na semana. | 5/7 dias |
| **NPS do Usuário** | Nível de satisfação do idoso/cuidador (0-10). | Nota > 8 |
