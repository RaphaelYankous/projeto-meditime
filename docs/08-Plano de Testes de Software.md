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
| **Caso de Teste** 	| **CT04 – Redirecionamento para botão de pânico**	|
|Requisito Associado | RF-006 - Disponibilizar botão de pânico configurável para emergências |
| Objetivo do Teste 	| Verificar se o sistema redireciona o usuário idoso para a tela de botão de pânico caso ele ainda não esteja configurado. |
| Passos 	| <ol><li>Acessar o aplicativo;</li><li>Clicar em "Entrar";</li><li>Preencher os dados do formulário;</li><li>Clicar no botão "Enviar";</li></ol> |
|Critério de Êxito | <ul><li>Após a realização do login, o sistema deve redirecionar o usuário para a tela de configuração de botão de pânico;</li><li>O sistema deve permtir que o usuário realize logout</li><li>Não deve ser possível acessar outra tela ou o menu lateral</li><li>Após clicar em "Cadastrar Botão", o sistema deve exibir um alerta de feedback e redirecionar o usuário para a tela inicial</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT05 – Cadastro de Idoso por usuário Familiar**	|
|Requisito Associado | RF-?	- ??? |
| Objetivo do Teste 	| Verificar se o sistema permite que o familiar cadastre um usuário Idoso. |
| Passos 	| <ol><li>Realizar login como familiar;</li><li>Acessar "Rede de Apoio";</li><li>Clicar em "Vincular Idoso";</li><li>Clicar em "Cadastrar Idoso";</li><li>Inserir os dados no formulário;</li><li>Clicar em "Cadastrar Botão".</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve validar os dados dos formulários envolvidos;</li><li>Após enviar as informações do idoso, o sistema deve redirecionar o usuário para a tela de configuração do botão de pânico;</li><li>Ao configurar o botão de pânico, o sistema deve exibir um feedback apontando que o idoso foi cadastrado com sucesso, e redirecionar o usuário para a lista de rede de apoio;</li></ul> |
|  	|  	|
| **Caso de Teste** 	| **CT07 – Cadastro de Medicamento**	|
|Requisito Associado | RF-?	- ??? |
| Objetivo do Teste 	| Verificar se o sistema permite que o familiar cadastre um usuário Idoso. |
| Passos 	| <ol><li>Realizar login como idoso;</li><li>Acessar "Meus Medicamentos";</li><li>Clicar em "Cadastrar Medicamento";</li><li>Inserir os dados no formulário;</li><li>Clicar em "Cadastrar".</li></ol> |
|Critério de Êxito | <ul><li>O sistema deve validar os dados do formulário;</li><li>O sistema deve exibir um feedback caso o cadastro seja efetuado com sucesso ou não;</li><li>Após o cadastro, o usuário deve ser redirecionado para a lista de seus medicamentos</li></ul> |

 
> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Práticas e Técnicas de Testes Ágeis](http://assiste.serpro.gov.br/serproagil/Apresenta/slides.pdf)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)
> - [Criação e Geração de Planos de Teste de Software](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)
