# Arquitetura da Solução

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>

Definição de como o software é estruturado em termos dos componentes que fazem parte da solução e do ambiente de hospedagem da aplicação.

![Arquitetura da Solução](img/02-mob-arch.png)

## Diagrama de Classes

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Classes”.

> - [Diagramas de Classes - Documentação da IBM](https://www.ibm.com/docs/pt-br/rational-soft-arch/9.6.1?topic=diagrams-class)
> - [O que é um diagrama de classe UML? | Lucidchart](https://www.lucidchart.com/pages/pt/o-que-e-diagrama-de-classe-uml)

## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.]

As referências abaixo irão auxiliá-lo na geração do artefato “Modelo ER”.

> - [Como fazer um diagrama entidade relacionamento | Lucidchart](https://www.lucidchart.com/pages/pt/como-fazer-um-diagrama-entidade-relacionamento)

## Esquema Relacional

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

Conceituar qualidade de fato é uma tarefa complexa, mas ela pode ser vista como um método gerencial que através de procedimentos disseminados por toda a organização, busca garantir um produto final que satisfaça às expectativas dos stakeholders.

No contexto de desenvolvimento de software, qualidade pode ser entendida como um conjunto de características a serem satisfeitas, de modo que o produto de software atenda às necessidades de seus usuários. Entretanto, tal nível de satisfação nem sempre é alcançado de forma espontânea, devendo ser continuamente construído. Assim, a qualidade do produto depende fortemente do seu respectivo processo de desenvolvimento.

A norma internacional ISO/IEC 25010, que é uma atualização da ISO/IEC 9126, define oito características e 30 subcaracterísticas de qualidade para produtos de software.
Com base nessas características e nas respectivas sub-características, identifique as sub-características que sua equipe utilizará como base para nortear o desenvolvimento do projeto de software considerando-se alguns aspectos simples de qualidade. Justifique as subcaracterísticas escolhidas pelo time e elenque as métricas que permitirão a equipe avaliar os objetos de interesse.

> **Links Úteis**:
>
> - [ISO/IEC 25010:2011 - Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models](https://www.iso.org/standard/35733.html/)
> - [Análise sobre a ISO 9126 – NBR 13596](https://www.tiespecialistas.com.br/analise-sobre-iso-9126-nbr-13596/)
> - [Qualidade de Software - Engenharia de Software 29](https://www.devmedia.com.br/qualidade-de-software-engenharia-de-software-29/18209/)
