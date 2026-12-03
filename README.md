<div align="center">

<img src="src/meditime/assets/logo.png" width="220" alt="MediTime">

Gestão de medicamentos e cuidados para idosos, conectando quem é cuidado, a família e o cuidador.

**🏆 [Projeto Destaque do Eixo 3](#reconhecimento): Análise e Desenvolvimento de Sistemas, PUC Minas, 1º semestre de 2026**

![Expo](https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=black)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![React Navigation](https://img.shields.io/badge/React_Navigation-7-6B52AE)
![Zod](https://img.shields.io/badge/Zod-4-3E67B1?logo=zod&logoColor=white)
![Render](https://img.shields.io/badge/API_no-Render-46E3B7?logo=render&logoColor=black)

[Capturas](#capturas) · [Reconhecimento](#reconhecimento) · [Como rodar](#como-rodar) · [Documentação](#documentação) · [Equipe](#equipe)

</div>

<br>

## Sobre

De 2000 a 2023, a proporção de idosos no Brasil quase dobrou, de 8,7% para 15,6% da população, cerca de 33 milhões de pessoas (IBGE, 2024). Com a idade vêm rotinas com vários remédios em horários diferentes, e com elas o esquecimento, a troca de medicamentos e o erro de dose. Os idosos são metade das pessoas em polifarmácia no país (Marin et al., 2008), e o uso inadequado de medicamentos aumenta em 27% a chance de internação (Cassoni et al., 2014). Muitas famílias não conseguem acompanhar o dia inteiro e, mesmo com um cuidador, falta um jeito simples de saber se a dose foi tomada.

O MediTime junta as três pontas desse cuidado num só aplicativo. O idoso vê o próximo remédio em letras grandes e confirma com um toque. A família acompanha de longe quantas doses já foram tomadas no dia. O cuidador tem a lista de tarefas do plantão. Consultas, sinais vitais e um botão de pânico completam a rotina.

## Funcionalidades

**Idoso**
- Próximo remédio em destaque e confirmação da dose com um toque ("Tomei meu remédio")
- Cadastro de medicamentos com nome, dosagem, frequência, horário e foto da caixa
- Agenda de consultas com médico, especialidade, data, horário e local
- Registro de sinais vitais (pressão e glicose) e relatório do histórico
- Botão de pânico configurável, que envia SMS para os contatos de emergência
- Busca de cuidadores por nome, cidade ou estado, com avaliação

**Familiar**
- Painel de acompanhamento: situação do idoso, percentual de doses tomadas no dia e próxima dose
- Atividade recente e cuidador responsável no momento
- Cadastro e vínculo de idosos à sua rede de apoio

**Cuidador**
- Painel do plantão com doses dadas, próxima dose e lista de tarefas para confirmar
- Dados do paciente atual e do familiar responsável

A interface foi pensada para o público idoso: botões grandes, alto contraste e poucos passos por tarefa.

## Capturas

<table>
  <tr>
    <td align="center" width="33%"><img src="docs/img/readme/inicio.jpg" width="240" alt="Página inicial"><br><sub>Página inicial</sub></td>
    <td align="center" width="33%"><img src="docs/img/readme/home-idoso.jpg" width="240" alt="Início do idoso"><br><sub>Idoso: próximo remédio</sub></td>
    <td align="center" width="33%"><img src="docs/img/readme/home-familiar.jpg" width="240" alt="Painel do familiar"><br><sub>Familiar: acompanhamento</sub></td>
  </tr>
  <tr>
    <td align="center" width="33%"><img src="docs/img/readme/home-cuidador.jpg" width="240" alt="Painel do cuidador"><br><sub>Cuidador: tarefas do plantão</sub></td>
    <td align="center" width="33%"><img src="docs/img/readme/consultas.jpg" width="240" alt="Minhas consultas"><br><sub>Minhas consultas</sub></td>
    <td align="center" width="33%"><img src="docs/img/readme/buscar-cuidador.jpg" width="240" alt="Busca de cuidadores"><br><sub>Busca de cuidadores</sub></td>
  </tr>
</table>

<sub>Telas da versão web do app, com dados fictícios.</sub>

## Reconhecimento

O MediTime foi escolhido como **Projeto Destaque do Eixo 3** no 1º semestre de 2026 pelo Instituto de Ciências Exatas e Informática da PUC Minas, "em reconhecimento ao excelente desempenho, à dedicação e ao compromisso demonstrados".

<div align="center">
  <img src="docs/img/readme/certificado-projeto-destaque.jpg" width="680" alt="Certificado de Projeto Destaque do Eixo 3, PUC Minas, 1º semestre de 2026">
</div>

## Arquitetura

```mermaid
graph LR
    App["App<br/>Expo / React Native"] -->|HTTPS / JSON| API["API REST<br/>json-server-auth (JWT)"]
    API --> DB[("db.json")]
    App -->|expo-sms| SMS["SMS de emergência"]
```

O app, feito em Expo, roda no Android, no iOS e no navegador. Ele conversa com uma API REST feita com `json-server` e `json-server-auth`, que cuida do cadastro, do login com token JWT e dos dados de usuários, medicamentos, consultas e rede de apoio. A API está hospedada no Render. O botão de pânico usa o SMS do próprio celular, pelo `expo-sms`.

## Stack

| Camada | Tecnologias |
| :--- | :--- |
| Mobile | Expo 54, React Native 0.81, React 19, React Navigation 7 (drawer e stack), React Native Paper |
| Formulários | React Hook Form, Zod |
| Recursos do aparelho | expo-image-picker (foto do remédio e do perfil), expo-sms (botão de pânico), AsyncStorage |
| API | json-server, json-server-auth (JWT), hospedada no Render |

## Como rodar

Pré-requisitos: Node.js 20 ou mais novo e, para testar no celular, o app **Expo Go**.

```bash
cd src/meditime
npm install
npx expo start
```

Leia o QR code com o Expo Go (Android) ou com a câmera (iOS). Para abrir no navegador, aperte `w` no terminal.

Por padrão o app usa a API publicada no Render. No plano gratuito, ela "dorme" quando fica parada, então o primeiro acesso pode levar quase um minuto. Crie uma conta pela tela **Criar Conta** e escolha o perfil (idoso, familiar ou cuidador).

**API local (opcional)**

```bash
cd src/meditime
npm run start-server   # http://localhost:3000
```

Depois troque o endereço em [`src/services/urls.js`](src/meditime/src/services/urls.js). As telas `CadastrarMedicamento.js` e `AvaliarCuidador.js` ainda têm o endereço escrito direto no código. No celular, use o IP do computador na rede local em vez de `localhost`.

## Documentação

A documentação completa do projeto está em [`docs/`](docs):

1. [Documentação de Contexto](docs/01-Documentação%20de%20Contexto.md): problema, objetivos, justificativa e público-alvo
2. [Especificação do Projeto](docs/02-Especificação%20do%20Projeto.md): personas, histórias de usuário e requisitos
3. [Metodologia](docs/03-Metodologia.md)
4. [Projeto de Interface](docs/04-Projeto%20de%20Interface.md)
5. [Arquitetura da Solução](docs/05-Arquitetura%20da%20Solução.md)
6. [Template Padrão da Aplicação](docs/06-Template%20Padrão%20da%20Aplicação.md)
7. [Programação de Funcionalidades](docs/07-Programação%20de%20Funcionalidades.md)
8. [Plano de Testes de Software](docs/08-Plano%20de%20Testes%20de%20Software.md) e [Registro](docs/09-Registro%20de%20Testes%20de%20Software.md)
9. [Plano de Testes de Usabilidade](docs/10-Plano%20de%20Testes%20de%20Usabilidade.md) e [Registro](docs/11-Registro%20de%20Testes%20de%20Usabilidade.md)
10. [Referências](docs/13-Referências.md)

O vídeo de apresentação está em [`presentation/apresentação.mp4`](presentation/apresentação.mp4).

## Equipe

Projeto desenvolvido no 3º semestre de Análise e Desenvolvimento de Sistemas da PUC Minas, no Eixo 3 (aplicação móvel).

- João Pedro Lopes da Silva
- Julio de Oliveira Nascimento
- Kelven Rodrigues da Silva
- Leticia Beatriz da Silva
- Pedro Ivo Dias Ferreira da Silva
- Raphael Yankous Machado Clemente
- Vinícius Claret Nunes

**Orientador:** Will Ricardo dos Santos Machado
