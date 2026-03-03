# Introdução

O MediTime é um aplicativo móvel desenvolvido em React Native e Expo, voltado para a gestão de medicamentos de idosos. Seu objetivo principal é auxiliar tanto os pacientes quanto seus cuidadores na manutenção do tratamento médico, oferecendo suporte para reduzir esquecimentos e minimizar erros no consumo de remédios.

A proposta é tornar o acompanhamento diário mais simples e seguro, garantindo maior confiabilidade na administração dos medicamentos e promovendo tranquilidade para familiares e cuidadores. Com uma interface acessível e intuitiva, o MediTime busca contribuir para a qualidade de vida dos idosos, reduzindo riscos de complicações médicas e internações desnecessárias, além de oferecer relatórios e histórico de uso que apoiam decisões médicas e fortalecem o cuidado no ambiente doméstico.

## Problema
A gestão da saúde de idosos no ambiente doméstico ainda é marcada por lacunas que custam caro — para a saúde, para as famílias e para o sistema. Segundo as Projeções de População do IBGE (2024), de 2000 a 2023 a proporção de idosos na população brasileira quase duplicou, passando de 8,7% para 15,6%, o que representa 33 milhões de pessoas — número que seguirá crescendo nas próximas décadas. Esse envelhecimento acelerado traz consigo esquemas medicamentosos cada vez mais complexos: de acordo com Marin et al. (2008), os idosos constituem metade das pessoas em situação de polifarmácia no Brasil, sendo comum encontrar em suas prescrições doses inadequadas, interações medicamentosas e uso de medicamentos sem valor terapêutico comprovado. As consequências são concretas — Cassoni et al. (2014) demonstram que o uso de medicamentos potencialmente inapropriados está associado a uma chance 27% maior de hospitalização entre idosos. Soma-se a isso a dificuldade de encontrar cuidadores qualificados por vias confiáveis — o Instituto de Pesquisa Econômica Aplicada (Ipea, 2025) alerta que, mantida a estrutura atual de cuidado, cerca de 2,3 milhões de idosos precisarão de cuidadores remunerados até 2050, e aproximadamente 1 milhão pode ficar desassistido — e o resultado é uma lacuna concreta: muita necessidade, pouca solução integrada.

## Objetivos

O objetivo principal deste projeto é desenvolver um aplicativo que facilite o gerenciamento de saúde e a rotina de cuidados de pessoas que necessitam de acompanhamento contínuo, como idosos e pessoas com deficiência, integrando pacientes, familiares e cuidadores em um único ambiente. A meta é aumentar a adesão aos tratamentos médicos, promover a autonomia do paciente e reduzir a sobrecarga física e mental dos responsáveis pelo cuidado. Para alcançar este objetivo geral, foram definidos os seguintes objetivos específicos:
- Desenvolver uma plataforma digital acessível: Criar um aplicativo intuitivo e de fácil usabilidade, adaptado para o público idoso, que sirva como um ponto central de conexão entre a pessoa necessitada, seus familiares e cuidadores profissionais;
- Gerenciar tratamentos e compromissos médicos: Implementar ferramentas para o registro e controle detalhado de consultas (horário, local, data) e o gerenciamento completo de medicamentos, incluindo controle de estoque, horários e dosagens;
- Monitorar a adesão medicamentosa em tempo real: desenvolver um sistema de alertas interativos que notifique o paciente no horário do medicamento, exigindo uma confirmação, e que dispare avisos automáticos para familiares e cuidadores em caso de omissão, mitigando os riscos da polifarmácia e do esquecimento;
- Facilitar a comunicação e a rastreabilidade da saúde: Permitir que cuidadores registrem ocorrências diárias na agenda do paciente (como variações de pressão ou emergências) e gerar relatórios automatizados de saúde (histórico de medicamentos e consultas) para auxiliar em futuras avaliações médicas.


## Justificativa

O MediTime foi desenvolvido porque, no dia a dia, muitos idosos precisam seguir rotinas com diversos medicamentos, em horários diferentes, o que aumenta a chance de esquecimentos, confusões entre remédios e erros de dose. Situações assim, mesmo parecendo pequenas, podem causar agravamento do quadro de saúde, visitas a serviços de emergência e preocupação constante para a família.

Outro ponto importante é que nem sempre existe acompanhamento contínuo. Muitas famílias não conseguem estar presentes o tempo todo e, mesmo quando há um cuidador, pode faltar uma forma simples e confiável de confirmar se a medicação foi tomada no horário correto. Com isso, surge um “vazio” entre o alerta e a certeza de que o procedimento foi realizado.

Diante desse cenário, o MediTime busca tornar o processo mais seguro e organizado, ajudando a garantir que o remédio certo seja utilizado na dose adequada e no momento indicado. A proposta central é oferecer alarmes persistentes, com opção de soneca, e um sistema de confirmação, permitindo registrar a adesão ao tratamento de maneira prática.

O diferencial do aplicativo está na rastreabilidade e no suporte ao cuidado: caso o usuário não confirme a dose, o sistema pode notificar um familiar ou cuidador, reduzindo o risco de falhas passarem despercebidas. Além disso, a aplicação pode contribuir com o acompanhamento por meio de histórico e relatórios, apoiando decisões e ajustes quando necessário.

Por fim, o projeto também se justificou pelo seu impacto social e técnico: socialmente, favorece a autonomia do idoso e traz mais tranquilidade para quem acompanha; tecnicamente, exige uma solução com foco em simplicidade, acessibilidade e confiabilidade, atendendo diferentes níveis de familiaridade com tecnologia.

## Público-Alvo

O público-alvo do MedTime é composto por um ecossistema de três perfis principais que interagem entre si para garantir a saúde e o bem-estar do idoso. O projeto foca em acessibilidade e confiabilidade, atendendo desde usuários com pouca familiaridade tecnológica até profissionais da saúde.

Perfis de Usuários:

Idosos e Pessoas com Necessidades Especiais:
São os usuários centrais da aplicação. Possuem, em geral, baixa familiaridade com tecnologias complexas, o que exige uma interface intuitiva, com fontes grandes e alertas sonoros claros. Dependem do sistema para manter a autonomia na gestão de seus medicamentos e compromissos médicos.

Familiares e Responsáveis: 
Atuam como os gestores do cuidado. Possuem nível intermediário de conhecimento tecnológico e utilizam a plataforma para monitorar a adesão medicamentosa à distância, receber alertas de omissão e contratar cuidadores profissionais.

Cuidadores Profissionais e Técnicos de Saúde: 
Enfermeiros, técnicos de enfermagem e cuidadores esporádicos que utilizam o aplicativo como ferramenta de trabalho. Buscam uma forma organizada de registrar ocorrências diárias e comprovar a realização de seus serviços para as famílias.
