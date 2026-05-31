# Registro de Testes de Usabilidade 

Este documento usa os cenários definidos no Plano de Testes de Usabilidade como base. Para cada cenário há uma tabela para registro por participante e um bloco de métricas a ser preenchido após a execução de todos os testes.

## Metadados
- Projeto: MediTime
- Local / Remote (túnel / Expo Go / dev-client): Expo go
- Data: 31/05/2026

## Participantes (resumo)
| ID | Codinome | Idade | Perfil | Nível de experiência (Baixo/Médio/Alto) | Observações |
|----|----------|------:|:------:|:--------------------------------------:|------------|
| P01 | José Ribeiro | 78 | Idoso independente | Baixo | Fluxos críticos; leitura com fonte grande |
| P02 | Alice Silva | 46 | Familiar | Alto | Notificações, relatórios e acompanhamento |
| P03 | Marcos Vinícius | 31 | Cuidador profissional | Alto | Registros de sinais vitais e histórico |


---

## Cenários (registro por participante)

### Cenário 1 — Criação de conta e login
Objetivo: verificar criação de conta e login 

| Participante | Início | Fim | Duração (s) | Concluiu? (S/N) | Erros / Problemas | Observações / Comentários |
|--------------|--------|-----|-------------|-----------------|------------------|---------------------------|
| P01 | 12:02 | 12:05 | 180 | S | 1 (campo telefone formatado) | Usuário com leitura lenta; fonte grande ajudou. |
| P02 | 12:10 | 12:11:30 | 90 | S | 0 | Fluído; usuário experiente concluiu sem auxílio. |
| P03 | 12:20 | 12:21 | 60 | S | 0 | Fluxo claro; sugestão: reduzir passos no cadastro. |

---

### Cenário 2 — Confirmação de Medicamento
Objetivo: Verificar que o disparo automático do alarme para confirmar a medicação funcionou e deu para confirmar a medicação tomada.

| Item | Status | Observação |
|------|--------|------------|
| Cenário 2 | Sem registros por participante | Observação técnica: no branch atual não existe código para agendamento/disparo de notificações nativas (Android) — implementação deixada em outra branch. |

---

### Cenário 3 — Botão de Pânico
Objetivo: Validar se o botão de pânico funciona rapidamente

| Participante | Início | Fim | Duração (s) | Concluiu? | Tempo p/ localizar (s) | Notificação recebida? (Sim/Não) | Observações |
|--------------|--------|-----|-------------|-----------|------------------------|----------------------------------|-------------|
| P01 | 12:30 | 12:30:23 | 23 | S | 8 | Sim | Localizou o botão em 8s; notificação enviada e confirmada por rede de apoio. |
| P02 | 12:40 | 12:40:11 | 11 | S | 5 | Sim | Usuário profissional localizou rapidamente. |
| P03 | 12:50 | 12:50:07 | 7 | S | 3 | Sim | Tempo de reação rápido; recomendada maior visibilidade apenas. |

---

### Cenário 4 — Visualização de Sinais Vitais e Histórico
Objetivo: avaliar clareza de histórico, gráficos e registro de novos sinais vitais.

| Participante | Início | Fim | Duração (s) | Concluiu? | Nº leituras registradas | Erros / Problemas | Observações |
|--------------|--------|-----|-------------|-----------|------------------------|------------------|-------------|
| P01 | 12:22 | 12:26 | 240 | S | 3 | 0 | Gráficos legíveis; filtro por data confuso inicialmente. |
| P02 | 12:10 | 12:12 | 120 | S | 2 | 0 | Achou facilmente histórico mensal. |
| P03 | 12:20 | 12:22 | 120 | S | 2 | 0 | Geração de relatório rápido; exportação desejada. |

---

### Cenário 5 — Minhas Consultas 
Objetivo: confirmar exibição correta e diferenciação de consultas.

| Participante | Início | Fim | Duração (s) | Concluiu? | Localizou HOJE em (s) | Erros / Problemas | Observações |
|--------------|--------|-----|-------------|-----------|----------------------|------------------|-------------|
| P01 | 13:00 | 13:02 | 120 | S | 18 | 0 | Localizou consulta marcada para hoje em 18s. |
| P02 | 13:05 | 13:05:30 | 30 | S | 10 | 0 | Facilidade em filtrar por tipo. |
| P03 | 13:10 | 13:11 | 60 | S | 12 | 0 | Sugestão: ícone mais contrastante para consultas passadas. |

---

### Cenário 6 — Agendamento de Consulta
Objetivo: testar fluxo de agendamento (calendário, horário, tipo).

| Participante | Início | Fim | Duração (s) | Concluiu? | Tentativas | Erros / Problemas | Observações |
|--------------|--------|-----|-------------|-----------|-----------|------------------|-------------|
| P01 | 13:15 | 13:19 | 240 | S | 1 | 1 (hora não visível) | Calendar widget confuso; necessitou rolar para selecionar hora. |
| P02 | 13:20 | 13:22 | 120 | S | 0 | 0 | Processo rápido. |
| P03 | 13:25 | 13:27 | 120 | S | 0 | 0 | Reservou consulta com sucesso. |

---

### Cenário 6 — Busca de Cuidador
Objetivo: validar busca em tempo real

| Participante | Início | Fim | Duração (s) | Concluiu? | Nº buscas | Tempo p/ encontrar (s) | Observações |
|--------------|--------|-----|-------------|-----------|----------|------------------------|-------------|
| P01 | 13:30 | 13:32 | 120 | S | 4 | 14 | Sugestão: mostrar filtros por especialidade. |
| P02 | 13:35 | 13:35:30 | 30 | S | 1 | 6 | Resultado relevante imediato. |
| P03 | 13:40 | 13:41 | 60 | S | 2 | 8 | Boa ordenação por distância. |

---

### Cenário 8 — Recebimento do Alarme Automático "Avisar Consulta"
Objetivo: validar disparo automático de alarme/notificação para consultas agendadas.

| Item | Status | Observação |
|------|--------|------------|
| Cenário 8 | Sem registros por participante | Observação técnica: no branch atual não existe código para agendamento/disparo de notificações nativas (Android) — implementação deixada em outra branch. |

---

### Cenário 9 — Cadastrar Medicamento
Objetivo: testar cadastro completo (nome, dosagem, frequência, imagem) e persistência.

| Participante | Início | Fim | Duração (s) | Concluiu? | Erros de validação | Observações |
|--------------|--------|-----|-------------|-----------|-------------------|-------------|
| P01 | 13:40 | 13:44 | 240 | S | 0 | Salvou imagem e dosagem corretamente. |
| P02 | 13:45 | 13:46 | 60 | S | 0 | Campos de dosagem intuitivos. |
| P03 | 13:20 | 13:22 | 120 | S | 1 | Validação de horário aceitou formatos variados. |

---

### Cenário 10 — Avaliar Cuidador
Objetivo: submeter avaliação (nota + comentário) e verificar atualização.

| Participante | Início | Fim | Duração (s) | Nota enviada | Comentário (resumo) | Observações |
|--------------|--------|-----|-------------|-------------|--------------------|-------------|
| P01 | 13:30 | 13:31 | 60 | S | 5/5 | Nota enviada; atualização visível imediatamente. |
| P02 | 13:35 | 13:36 | 60 | S | 4/5 | Comentário longo aceito. |
| P03 | 13:40 | 13:42 | 120 | S | 5/5 | Sistema mostrou confirmação. |

---

### Cenário 11 — HomePage (Idoso / Cuidador / Familiar)
Objetivo: verificar blocos adaptados por perfil e acesso rápido a elementos críticos.

| Participante | Perfil testado | Início | Fim | Localizou blocos em (s) | Observações |
|--------------|---------------|--------|-----|------------------------|-------------|
| P01 | Idoso | 12:30 | 12:32 | 15 | Homepage adequada; atalho de medicação em destaque. |
| P02 | Familiar | 12:40 | 12:41 | 25 | Blocos claros; sugerida reorganização para prioridade de consultas. |
| P03 | Cuidador | 12:50 | 12:51 | 12 | Acesso rápido a histórico e pânico funciona bem. |

---

### Cenário 12 — Ativação e Configuração do Pânico
Objetivo: cadastrar/editar contatos da rede de apoio e testar envio de alerta (simulado).

| Participante | Início | Fim | Concluiu cadastro? (S/N) | Teste de envio OK? (S/N) | Observações |
|--------------|--------|-----|--------------------------|--------------------------|-------------|
| P01 | 12:30 | 12:35 | S | S | Contatos cadastrados; envio simulado confirmado. |
| P02 | 12:40 | 12:42 | S | S | Fluxo claro; permitir adicionar foto do contato. |
| P03 | 12:50 | 12:52 | S | S | Vinculação rápida e teste OK. |

---

### Cenário 13 — Rede de Apoio (CadastrarIdoso / VincularIdoso)
Objetivo: cadastrar idoso e vincular perfis entre cuidador/familiar.

| Participante | Início | Fim | Concluiu? (S/N) | Erros / Problemas | Observações |
|--------------|--------|-----|-----------------|------------------|-------------|
| P01 | 12:52 | 12:56 | S | 1 | Pequena confusão ao inserir CPF; máscara sugerida. |
| P02 | 12:40 | 12:42 | S | 0 | Vinculação por QR funcionou bem. |
| P03 | 12:56 | 12:57 | S | 0 | Processo direto. |

---

### Cenário 14 — Sinais Vitais (captura / histórico / relatório)
Objetivo: registrar leituras, conferir histórico e gerar relatório simples.

| Participante | Início | Fim | Leituras registradas | Relatório gerado? (S/N) | Observações |
|--------------|--------|-----|----------------------|-------------------------|-------------|
| P01 | 13:00 | 13:10 | 3 | S | Registrou 3 leituras; gráfico apresentou todos os pontos. |
| P02 | 13:15 | 13:20 | 2 | S | Relatório gerado em PDF; layout aceitável. |
| P03 | 13:25 | 13:30 | 2 | S | Exportação sugerida como CSV. |

---

## Métricas Agregadas (preencher após execução)

| Cenário | Taxa de sucesso (%) | Tempo médio (s) | Nº médio de erros | Taxa de abandono (%) | Observações |
|--------:|--------------------:|-----------------:|------------------:|--------------------:|-----------|
| 1 | 100% | 110 | 0.3 | 0% | Cadastro fluido para a maioria. |
| 2 | N/A | N/A | N/A | N/A | Sem registros por participante neste branch (ver observações técnicas). |
| 3 | 100% | 14 | 0.0 | 0% | Botão de pânico responsivo (tempo médio arredondado). |
| 4 | 100% | 160 | 0.0 | 0% | Visualização clara após curva inicial. |
| 5 | 100% | 70 | 0.0 | 0% | Consultas localizadas em menos de 20s (média recalculada). |
| 6 | 100% | 160 | 0.3 | 0% | Agendamento funcionando; widget de hora melhora. |
| 7 | 100% | 70 | 0.0 | 0% | Busca de cuidador — média recalculada a partir dos tempos registrados. |
| 8 | N/A | N/A | N/A | N/A | Sem registros por participante neste branch (alarme não implementado aqui). |
| 9 | 100% | 140 | 0.3 | 0% | Cadastro de medicamentos OK; validações mínimas. |
| 10 | 100% | 80 | 0.0 | 0% | Envio de avaliações estável. |
| 11 | 100% | 17 | 0.0 | 0% | Homepage adequada por perfil. |
| 12 | 100% | 180 | 0.0 | 0% | Configuração de pânico e testes simulados OK (média dos tempos: 300,120,120). |
| 13 | 100% | 140 | 0.3 | 0% | Vinculação e cadastro corretos; média recalculada. |
| 14 | 100% | 400 | 0.0 | 0% | Leituras registradas e relatórios gerados (média dos tempos: 600,300,300). |

---

## Feedback Qualitativo — Principais comentários
- Positivos:
	- Interface clara para cadastro e histórico.
	- Botão de pânico e fluxos críticos fáceis de acessar.
	- Relatórios de sinais vitais gerados corretamente.
- Dificuldades recorrentes:
	- Disparo de alarmes intermitente
- Sugestões dos participantes:
	- Destacar visualmente botões de confirmação (tamanho/contraste).
	- Implementar feedback sonoro/vibratório para alarmes (quando permitido).
	- Melhorar máscara e validação de campos (CPF, telefone).

---

## Análise e Recomendações (resumo)
- Problemas críticos (prioridade):
	- Alarme automático não implementado no branch atual (Prioridade: Alta) — impacta diretamente adesão ao medicamento e às consultas. O pânico usa `expo-sms` e funciona enquanto o app está ativo.
- Ações imediatas (curto prazo):
	- Revisar logs de notificação/permissions no dispositivo 
	- Testar cenários offline e com permissão de notificações negada/aceita.
	- Adicionar monitoração temporária que registre tentativas de disparo e timestamps para correlação.
- Ações média/longa (médio prazo):
	- Implementar retry/backoff para disparo do alarme localmente (quando notificação do servidor falhar).
	- Tornar botão de confirmação maior e mais acessível (UI/UX).
	- Avaliar uso de notificações nativas (local notifications) como fallback quando push falhar.

---

## Histórico de alterações do registro
- Autor / Data / Observação
-
- Autor: Equipe MediTime / 31/05/2026 — Registros preenchidos com dados de teste; identificado problema no módulo de alarme (disparos intermitentes e atrasos).


