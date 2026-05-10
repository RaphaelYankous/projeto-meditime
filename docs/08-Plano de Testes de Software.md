# Plano de Testes de Software

Os testes funcionais a serem realizados na aplicação são descritos a seguir.
 
| **Caso de Teste** 	| **CT01 – Verificar o funcionamento do cadastro de perfil** 	|
|:---:	|:---	|
|	Requisito Associado 	| RF-001 - Permitir o cadastro de perfis (Idoso, Familiar e Cuidador) |
| Objetivo do Teste 	| Verificar se uma conta é criada no sistema após o preenchimento e envio do formulário. |
| Passos 	| <ol><li>Acessar o aplicativo;</li><li>Clicar em "Criar conta";</li><li>Preencher os dados do formulário;</li><li>Clicar no botão "Enviar";</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve realizar a validação dos campos;</li><li>O sistema deve exibir um feedback caso a conta seja criada com sucesso ou não;</li><li>Após a criação de conta, o usuário deve ser redirecionado para a tela de login;</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT02 – Verificar fluxo de login e logout**	|
|Requisito Associado | RF-?	- ??? |
| Objetivo do Teste 	| Verificar se o sistema valida credenciais e bloqueia acessos não autorizados. |
| Passos 	| <ol><li>Acessar o aplicativo;</li><li>Clicar em "Entrar";</li><li>Preencher os dados do formulário;</li><li>Clicar no botão "Enviar";</li><li>Clicar em "Sair"</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve realizar a validação dos campos;</li><li>O sistema deve exibir um feedback caso o login seja efetuado com sucesso ou não;</li><li>Após o login efetuado com sucesso, o usuário deve ser redirecionado para a tela inicial de acordo com seu perfil;</li><li>Após efetuar o logout, o sistema deve redirecionar o usuário para a landing page e exibir uma mensagem de feedback </li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT03 – Redirecionamento para botão de pânico**	|
|Requisito Associado | RF-006 - Disponibilizar botão de pânico configurável para emergências |
| Objetivo do Teste 	| Verificar se o sistema redireciona o usuário idoso para a tela de botão de pânico caso ele ainda não esteja configurado. |
| Passos 	| <ol><li>Acessar o aplicativo;</li><li>Clicar em "Entrar";</li><li>Preencher os dados do formulário;</li><li>Clicar no botão "Enviar";</li></ol> |
|Critério de Êxito | <ul><li>Após a realização do login, o sistema deve redirecionar o usuário para a tela de configuração de botão de pânico;</li><li>O sistema deve permtir que o usuário realize logout</li><li>Não deve ser possível acessar outra tela ou o menu lateral</li><li>Após clicar em "Cadastrar Botão", o sistema deve exibir um alerta de feedback e redirecionar o usuário para a tela inicial</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT04 – Cadastro de Idoso por usuário Familiar**	|
|Requisito Associado | RF-006 - Disponibilizar botão de pânico configurável para emergências |
| Objetivo do Teste 	| Verificar se o sistema permite que o familiar cadastre um usuário Idoso. |
| Passos 	| <ol><li>Realizar login como familiar;</li><li>Acessar "Rede de Apoio";</li><li>Clicar em "Vincular Idoso";</li><li>Clicar em "Cadastrar Idoso";</li><li>Inserir os dados no formulário;</li><li>Clicar em "Cadastrar Botão".</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve validar os dados dos formulários envolvidos;</li><li>Após enviar as informações do idoso, o sistema deve redirecionar o usuário para a tela de configuração do botão de pânico;</li><li>Ao configurar o botão de pânico, o sistema deve exibir um feedback apontando que o idoso foi cadastrado com sucesso, e redirecionar o usuário para a lista de rede de apoio;</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT05 – Cadastro de Medicamento**	|
|Requisito Associado | RF-002	- Permitir o cadastro de medicamentos com nome, dosagem, horário e foto |
| Objetivo do Teste 	| Verificar se o sistema permite o cadastro de medicamentos para usuários idosos. |
| Passos 	| <ol><li>Realizar login como idoso;</li><li>Acessar "Meus Medicamentos";</li><li>Clicar em "Cadastrar Medicamento";</li><li>Inserir os dados no formulário;</li><li>Clicar em "Cadastrar".</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve validar os dados do formulário;</li><li>O sistema deve exibir um feedback caso o cadastro seja efetuado com sucesso ou não;</li><li>Após o cadastro, o usuário deve ser redirecionado para a lista de seus medicamentos</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT06 – Disparo de Alarme**	|
|Requisito Associado | <ul><li>RF-003	- Emitir alarmes persistentes com interface sonora e função soneca</li><li>RF-004 - Permitir a confirmação simples da ingestão do medicamento pelo idoso</li><li>RF-005 - Notificar automaticamente o familiar em caso de omissão de doses</li><li>RF-008 - Registrar histórico completo de ingestão</li><li>RF-014 - Notificar o usuário sobre o baixo estoque de medicamentos (Gestão de Insumos)</li></ul> |
| Objetivo do Teste 	| Verificar se o sistema dispara alarmes de acordo com os medicamentos do idoso. |
| Passos 	| <ol><li>Realizar login como idoso que tenha medicamento cadastrado;</li><li>Aguardar o horário do medicamento;</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve exibir a tela de alarme de acordo com o horário do medicamento;</li><li>Deve ser possível realizar a confirmação do alarme, desligando o mesmo;</li><li>Ao confirmar o alarme, o sistema deve registrar a ingestão do medicamento;</li><li>Quando a tela do alarme for ativada e nenhuma ação for tomada pelo usuário, o sistema deve disparar uma notificação para a rede de apoio do idoso, informando que o medicamento não foi ingerido na hora correta.</li><li>Após a confirmação, o sistema deve atualizar o estoque daquele medicamento para o idoso logado, e enviar uma notificação caso o estoque esteja próximo do fim</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT07 – Cadastro de Medicamento**	|
|Requisito Associado | RF-002	- Permitir o cadastro de medicamentos com nome, dosagem, horário e foto |
| Objetivo do Teste 	| Verificar se o sistema permite o cadastro de medicamentos para usuários idosos. |
| Passos 	| <ol><li>Realizar login como idoso;</li><li>Acessar "Meus Medicamentos";</li><li>Clicar em "Cadastrar Medicamento";</li><li>Inserir os dados no formulário;</li><li>Clicar em "Cadastrar".</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve validar os dados do formulário;</li><li>O sistema deve exibir um feedback caso o cadastro seja efetuado com sucesso ou não;</li><li>Após o cadastro, o usuário deve ser redirecionado para a lista de seus medicamentos</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT08 – Sinais Vitais**	|
|Requisito Associado | RF-007	- Registrar histórico completo de sinais vitais (pressão/glicemia) |
| Objetivo do Teste 	| Verificar se o sistema permite o cadastro de sinais vitais para usuários idosos. |
| Passos 	| <ol><li>Realizar login;</li><li>Acessar "Sinais Vitais";</li><li>Clicar em "Registrar Sinais";</li><li>Preencher o formulário;</li><li>Clicar em "Enviar".</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve validar os dados do formulário;</li><li>O sistema deve exibir um feedback caso o cadastro seja efetuado com sucesso ou não;</li><li>Após o cadastro, o usuário deve ser redirecionado para a tela de Sinais Vitais</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT09 – Cadastro de Consulta**	|
|Requisito Associado | RF-015	- Permitir o registro de consultas médicas (Data, Local e Hora) |
| Objetivo do Teste 	| Verificar se o sistema permite o cadastro de consultas para usuários idosos. |
| Passos 	| <ol><li>Realizar login como idoso;</li><li>Acessar "Minhas Consultas";</li><li>Clicar em "Cadastrar Consulta";</li><li>Inserir os dados no formulário;</li><li>Clicar em "Cadastrar".</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve validar os dados do formulário;</li><li>O sistema deve exibir um feedback caso o cadastro seja efetuado com sucesso ou não;</li><li>Após o cadastro, o usuário deve ser redirecionado para a lista de suas consultas</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT10 – Buscar Cuidadores**	|
|Requisito Associado | <ul><li>RF-009	- Permitir a busca de cuidadores com filtros de localização e especialidade</li><li>RF-010	-Exibir perfil do cuidador com qualificações e avaliações</li><li>RF-017 - Exibir mapa interativo com localização de cuidadores próximos</li></ul> |
| Objetivo do Teste 	| Verificar se a busca por cuidadores respeita os filtros aplicados e retorna os dados corretos. |
| Passos 	| <ol><li>Realizar login como idoso ou familiar;</li><li>Acessar "Buscar Cuidadores";</li><li>Aplicar filtros desejados;</li><li>Clicar em um dos resultados exibidos.</li></ol> |
|Critério de Êxito | <ul><li>O sitema deve exibir a lista de cuidadores de acordo com os filtros aplicados;</li><li>Caso nenhum cuidador seja encontrado, deverá ser exibida uma mensagem esclarecendo isso para o usuário;</li><li>Ao selecionar um cuidador, o usuário deve ser redirecionado para a tela de perfil do cuidador, onde serão exibidos os dados do mesmo.</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT11 – Relatório do perfil idoso**	|
|Requisito Associado | RF-011	- Emitir relatório de adesão à medicação em PDF para acompanhamento médico |
| Objetivo do Teste 	| Verificar se o sistema permite o cadastro de sinais vitais para usuários idosos. |
| Passos 	| <ol><li>Realizar login;</li><li>Acessar "Sinais Vitais";</li><li>Clicar em "Relatórios";</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve exibir uma lista com dados de ingestão de medicamentos e sinais vitais do idoso de uma forma clara;</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT12 – Avaliação do Cuidador**	|
|Requisito Associado | RF-018 - Permitir que o usuario avalie o cuidador |
| Objetivo do Teste 	| Verificar se o sistema permite a avaliação do cuidador. |
| Passos 	| <ol><li>Realizar login como idoso que possui um cuidador;</li><li>Acessar "Rede de Apoio";</li><li>Acessar o perfil do cuidador;</li><li>Clicar em "Avaliar Cuidador";</li><li>Preencher o formulário;</li><li>Clicar em "Enviar"</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve relalizar a verificação dos campos do forumlário;</li><li>Ao avaliar, o sistema deve atualizar a média de avaliação do cuidador</li><li>O sistema deve redirecionar o usuário para o perfil do cuidador após a ação.</li></ul> |
 
> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Práticas e Técnicas de Testes Ágeis](http://assiste.serpro.gov.br/serproagil/Apresenta/slides.pdf)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)
> - [Criação e Geração de Planos de Teste de Software](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)
