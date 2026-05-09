# Template Padrão da Aplicação

<span style="color:red">Pré-requisitos: <a href="02-Especificação do Projeto.md"> Especificação do Projeto</a></span>, <a href="04-Projeto de Interface.md"> Projeto de Interface</a>, <a href="03-Metodologia.md"> Metodologia</a>

O layout do **MediTime** foi projetado para ser intuitivo, com foco especial na acessibilidade para idosos, sem comprometer a eficiência técnica necessária para cuidadores e familiares.

## 1. Identidade Visual

A paleta de cores e a tipografia foram escolhidas para transmitir confiança, clareza e facilitar a leitura.

### 1.1 Paleta de Cores
* **Cor Primária:** Azul `#33A1DD` (Segurança e Saúde) - Usada em botões de ação principal e cabeçalhos.
* **Cor Secundária:** Verde `#22c55e` (Confirmação) - Usada para indicar que o remédio foi tomado.
* **Cor de Alerta:** Vermelho `#ef4444` (Atenção) - Usada para notificações de horários e alertas de estoque.
* **Fundo:** Branco `#ffffff` - Para evitar o reflexo excessivo e melhorar o contraste.

### 1.2 Tipografia
* **Fonte:** Arial, padrão do sistema.
* **Tamanhos:**
    * Títulos: 22pt a 24pt.
    * Corpo de texto: Mínimo 16pt (Acessibilidade para visão reduzida).
    * Botões: Texto em negrito com contraste alto.

## 2. Layout Padrão

A aplicação segue uma estrutura de "Single Page" dentro das funcionalidades principais para evitar confusão de navegação:

* **Conteúdo Central:** Organizado em *Cards* (cartões) com bordas arredondadas e sombras suaves para separar visualmente cada medicamento ou tarefa.
* **Navegação Lateral (Drawer.Screen):** Menu com ícones grandes para acesso rápido a:
    * **Início:** Resumo do dia.
    * **Buscar Cuidador:** Idoso busca cuidador.
    * **Avaliar Cuidador:** Idoso avalia cuidador.
    * **Rede de Apoio:** Redes de apoio ao cuidador.
    * **Consultas:** Anotações de consultas.

## 3. Responsividade

A interface foi desenhada utilizando o conceito de **Mobile First**:
* Utilização de *Flexbox* para garantir que os botões e campos de entrada ocupem a largura adequada em diferentes tamanhos de tela.
* Botões de clique (TouchableOpacity) com altura mínima de 96px para facilitar a interação de usuários com dificuldades motoras.

## 4. Iconografia

Utilizaremos a biblioteca **react-native-paper** e **material icons** para manter a padronização visual:
* `account`: Representação de visão do idoso.
* `account-group`: Representação Visão da Familia.
* `bell-ring`: Para alertas de horários.
* `check-circle`: Para confirmação de dose tomada.

## 5. Diferenciação de Perfis (UX)

Embora o layout seja padronizado, a experiência muda conforme o perfil:
* **Perfil Idoso:** Interface simplificada, botões maiores e mais opções disponiveis como: Buscar cuidador e Avaliar cuidador.
* **Perfil Cuidador/Familiar:** Acesso a gráficos de desempenho, logs de horários e gestão de múltiplos perfis de idosos.

## 6. Telas da Aplicação

Nesta seção são apresentadas as telas implementadas, demonstrando a aplicação da identidade visual e do layout padrão definidos anteriormente.

### 6.1 Landing Page
<div align="center">
  <img src="https://github.com/user-attachments/assets/b1a6fe8e-5bcd-4f45-be39-3faca2ced0bd" width="200" />
<img src="https://github.com/user-attachments/assets/1313154c-f221-440e-be7f-5ff00ab116ed" width="200" />
<img src="https://github.com/user-attachments/assets/811ddc58-672f-4160-b687-038d3c9b83eb" width="200" />
</div>

*Descrição: Tela inicial de apresentação do MediTime com opções de entrada.*

### 6.2 Cadastro
<div align= "center">
  <img width="369" height="811" alt="image" src="https://github.com/user-attachments/assets/77158092-a9f0-4fbf-9d4c-10f8230b0863" />

</div>
*Descrição: Fluxo de criação de conta com seleção de perfil (Idoso, Cuidador ou Familiar).*

### 6.3 Login
<div align="center">
  <img width="371" height="816" alt="image" src="https://github.com/user-attachments/assets/cf0e3097-eb89-4587-8a26-8d8d1f052619" />
</div>
*Descrição: Acesso ao sistema para usuários já cadastrados.*

### 6.4 Início (Home) - Pós Login
<div align="center">
  <img width="364" height="815" alt="image" src="https://github.com/user-attachments/assets/43cd07e6-9740-4af9-881b-47c60829ebce" />
</div>
*Descrição: Dashboard principal com o resumo do dia e alertas de medicamentos.*

### 6.5 Buscar Cuidador
<div align="center">
<img width="368" height="812" alt="image" src="https://github.com/user-attachments/assets/9c517ebf-2336-47de-b2e3-7370208638f8" />
</div>
*Descrição: Funcionalidade exclusiva para o perfil Idoso localizar cuidadores disponíveis.*

### 6.6 Avaliar Cuidador
<div align="center">
  <img width="374" height="814" alt="image" src="https://github.com/user-attachments/assets/2725ec4f-2509-40f4-815a-ad0c431a0cb6" />
</div>
*Descrição: Sistema de feedback e notas para os cuidadores contratados.*

### 6.7 Rede de Apoio
<div align="center">
  <img width="371" height="812" alt="image" src="https://github.com/user-attachments/assets/7f1d3887-3627-4284-9d36-6ab5d3289577" />
</div>
*Descrição: Espaço destinado a recursos e conexões de suporte ao cuidador.*

### 6.8 Minhas Consultas
<div align="center">
  <img width="367" height="815" alt="image" src="https://github.com/user-attachments/assets/74cb7788-936a-4281-a20c-c5c3f3c11344" />
</div>
**Descricao** Registro e anotações sobre consultas médicas agendadas ou realizadas.
