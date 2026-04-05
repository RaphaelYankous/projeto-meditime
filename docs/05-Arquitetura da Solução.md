# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

<img width="1921" height="1863" alt="DiagramaDeClasseMediTimeAtual drawio" src="https://github.com/user-attachments/assets/7b95f7bc-0d72-48f2-a31b-9d75517f5eb0" />


## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.]
<img width="1922" height="1069" alt="ModeloErMeditime drawio" src="https://github.com/user-attachments/assets/416026b6-c781-472f-a0ba-21261e759285" />


## Esquema Relacional

![Esquema](img/Esquema.svg)
O Esquema Relacional corresponde à representação dos dados em tabelas juntamente com as restrições de integridade e chave primária.
 
As referências abaixo irão auxiliá-lo na geração do artefato “Esquema Relacional”.

> - [Criando um modelo relacional - Documentação da IBM](https://www.ibm.com/docs/pt-br/cognos-analytics/10.2.2?topic=designer-creating-relational-model)

## Modelo Físico

Entregar um arquivo banco.sql contendo os scripts de criação das tabelas do banco de dados. Este arquivo deverá ser incluído dentro da pasta src\bd.

## Tecnologias Utilizadas

Para a implementação da solução **MediTime**, foi selecionado um conjunto de tecnologias modernas que permitem o desenvolvimento multiplataforma (iOS e Android) com foco em alta performance e uma experiência de usuário (UX) simplificada para o público idoso.

### 1. Linguagens, Frameworks e Bibliotecas
* **React Native:** Framework principal para o desenvolvimento da aplicação, permitindo a criação de componentes nativos utilizando uma base de código única em JavaScript.
* **Expo:** Frameworks para acelera o ciclo de desenvolvimento, facilitando o acesso a APIs nativas (como notificações em segundo plano) e simplificando o processo de compilação.
* **JavaScript:** Linguagem de programação base utilizada para toda a lógica de negócio e interações do aplicativo.
* **React Navigation:** Biblioteca para o gerenciamento de rotas e navegação fluida entre as diferentes telas da aplicação.
* **Expo Notifications:** Biblioteca fundamental para a implementação dos alarmes persistentes e das notificações automáticas enviadas aos familiares.

### 2. Persistência de Dados (Banco de Dados Local)
* **SQLite (Expo SQLite):** Banco de dados relacional leve utilizado para armazenar os dados diretamente no dispositivo. Essa escolha garante que o sistema de alarmes e o histórico de medicação funcionem de forma autônoma, sem depender de conexão com a internet (RNF-003).
* **AsyncStorage:** Utilizado para o armazenamento de dados simples, como preferências de interface (alto contraste e tamanho de fonte).

### 3. Ferramentas de Desenvolvimento e Design
* **Visual Studio Code:** Ambiente de desenvolvimento principal (IDE).
* **Figma:** Ferramenta utilizada para a criação do protótipo de alta fidelidade e design de interface focada em acessibilidade.
* **Expo Go:** Aplicativo utilizado para testes em tempo real em dispositivos físicos durante o desenvolvimento.

---

### Relação entre as Tecnologias e Fluxo de Interação

O diagrama abaixo ilustra como as tecnologias se relacionam e qual o caminho que a interação do usuário percorre no sistema até que uma resposta seja retornada:

```mermaid
graph TD
    A[Usuário/Idoso] -->|Confirma dose ou pede ajuda| B[Interface - React Native]
    B -->|Processa comando| C[Lógica de Negócio - Expo]
    C -->|Persiste dados| D[(Banco Local - SQLite)]
    D -->|Retorna confirmação| C
    C -->|Agenda alertas| E[Expo Notifications API]
    E -->|Dispara Alarme Sonoro| A
    C -->|Em caso de omissão| F[Serviço de Nuvem/Push]
    F -->|Notifica| G[Celular do Cuidador]
```
## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)

## Qualidade de Software

Dado o escopo crítico do MediTime, que envolve a gestão de medicamentos e atende majoritariamente a um público idoso e pessoas com necessidades especiais, a equipe priorizou as seguintes características e subcaracterísticas para nortear o desenvolvimento e os testes da aplicação:


1. Usabilidade:
   
A capacidade do software de ser compreendido, aprendido, operado e atraente ao usuário. É a característica principal do projeto devido ao público-alvo.

 -Subcaracterísticas Priorizadas: * Acessibilidade: Garantir que o aplicativo possa ser utilizado por pessoas com limitações visuais ou motoras (ex: tremores ou visão cansada).

    .Operabilidade e Proteção contra erros do usuário: Garantir que ações críticas, como confirmar uma medicação, sejam simples e à prova de cliques acidentais.

 -Justificativa: Idosos frequentemente possuem baixa familiaridade tecnológica e possíveis limitações físicas. Uma interface complexa resultaria no abandono do aplicativo, invalidando a proposta de valor.

 -Métricas de Avaliação:

    .Índice de Contraste: O contraste visual das telas deve atingir, no mínimo, o nível AA das diretrizes WCAG (RNF-001).

    .Taxa de Erro na Tarefa: Número médio de cliques incorretos que um usuário idoso realiza ao tentar confirmar uma dose durante os testes de usabilidade.

    .Tempo de Conclusão da Tarefa: Tempo médio para realizar o cadastro de um medicamento no sistema.


2. Confiabilidade:
   
O grau em que um sistema ou componente desempenha suas funções especificadas sob condições estabelecidas por um período de tempo.

  -Subcaracterísticas Priorizadas: * Disponibilidade: O sistema estar acessível e operacional quando exigido para uso.

    Tolerância a falhas: O sistema operar conforme o esperado mesmo na presença de falhas de hardware ou software (como falta de conexão).

  -Justificativa: O esquecimento de uma dose pode agravar quadros de saúde. O sistema de alarmes e o botão de pânico devem funcionar independentemente de instabilidades na rede de internet (RNF-003).

  -Métricas de Avaliação:

    Taxa de Sucesso de Alarme Offline: Percentual de alarmes que disparam corretamente no horário agendado com o dispositivo em "Modo Avião" (sem rede celular ou Wi-Fi).

    Disponibilidade de Notificações (Uptime): Manter os serviços em nuvem operacionais em 99% do tempo para garantir a entrega de notificações aos cuidadores e familiares.


3. Eficiência de Desempenho:
   
Esta característica representa o desempenho relativo à quantidade de recursos utilizados sob condições estabelecidas.

  -Subcaracterísticas Priorizadas: * Comportamento em relação ao tempo: Os tempos de resposta, processamento e taxas de transferência de um sistema sob certas condições.

  -Justificativa: Em situações de emergência (acionamento do botão de pânico) ou omissão de dose, a rede de apoio precisa ser notificada imediatamente para que a intervenção seja eficaz.

  -Métricas de Avaliação:

    Latência de Notificações Críticas: Tempo decorrido entre o acionamento do botão de pânico/omissão de dose e a chegada do alerta no celular do familiar, com limite máximo tolerável de 1 minuto (RNF-005).

    Tempo de Resposta da Interface: Tempo de carregamento das transições de tela e requisições no dispositivo, que não deve exceder 3 segundos (RNF-006).


4. Segurança:
   
A capacidade do produto de software de proteger informações e dados, de forma que pessoas ou sistemas não autorizados não possam lê-los ou modificá-los.

  -Subcaracterísticas Priorizadas:

    Confidencialidade: Garantir que os dados sejam acessíveis apenas àqueles autorizados a ter acesso.

  -Justificativa: O aplicativo coleta, processa e armazena dados sensíveis de saúde (histórico de medicações, consultas, sinais vitais). A conformidade com a LGPD é uma restrição obrigatória do projeto.

  -Métricas de Avaliação:

    Cobertura de Criptografia: Percentual de dados sensíveis criptografados no banco de dados local (SQLite) e no tráfego de rede (uso de HTTPS) (RNF-002).

    Aprovação em Testes de Autenticação: Verificação do correto bloqueio de acessos não autorizados nas rotas que exigem o segundo fator de autenticação (RNF-007).
