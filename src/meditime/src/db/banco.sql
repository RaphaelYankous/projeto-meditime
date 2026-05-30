-- ============================================================
-- MediTime — Modelo Físico do Banco de Dados
-- Gerado a partir do Diagrama de Classes (versão atual)
-- Compatível com MySQL 8+ / MariaDB 10.6+
-- ============================================================

-- ============================================================
-- 1. USUARIO
-- Tabela base de autenticação. Todos os perfis (Idoso,
-- Familiar, Cuidador) referenciam esta tabela via usuario_id.
-- ============================================================
CREATE TABLE usuario (
    id               VARCHAR(36)  NOT NULL,
    nome             VARCHAR(100) NOT NULL,
    email            VARCHAR(150) NOT NULL,
    senha_hash       VARCHAR(255) NOT NULL,
    telefone         VARCHAR(20),
    tipo_perfil      ENUM('idoso','familiar','cuidador') NOT NULL,
    endereco         VARCHAR(255),
    data_nascimento  DATE,
    criado_em        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_usuario_email (email)
);

-- ============================================================
-- 2. IDOSO
-- Extensão de Usuario. Campo "assistido" indica se o idoso
-- depende de um cuidador ou familiar para operar o app.
-- ============================================================
CREATE TABLE idoso (
    id          VARCHAR(36)  NOT NULL,
    usuario_id  VARCHAR(36)  NOT NULL,
    assistido   BOOLEAN      NOT NULL DEFAULT FALSE,
    criado_em   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_idoso_usuario (usuario_id),
    CONSTRAINT fk_idoso_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuario(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 3. FAMILIAR
-- Extensão de Usuario. Pode cadastrar idosos e receber alertas.
-- ============================================================
CREATE TABLE familiar (
    id               VARCHAR(36) NOT NULL,
    usuario_id       VARCHAR(36) NOT NULL,
    grau_parentesco  VARCHAR(50),
    criado_em        DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_familiar_usuario (usuario_id),
    CONSTRAINT fk_familiar_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuario(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 4. CUIDADOR
-- Extensão de Usuario. Pode ter assinatura ativa na plataforma.
-- ============================================================
CREATE TABLE cuidador (
    id                VARCHAR(36)   NOT NULL,
    usuario_id        VARCHAR(36)   NOT NULL,
    assinatura_ativa  BOOLEAN       NOT NULL DEFAULT FALSE,
    criado_em         DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_cuidador_usuario (usuario_id),
    CONSTRAINT fk_cuidador_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuario(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 5. INFORMACOES_CUIDADOR
-- Perfil profissional do cuidador: localização, currículo, COREN.
-- Relação 1:1 com Cuidador.
-- ============================================================
CREATE TABLE informacoes_cuidador (
    id             VARCHAR(36) NOT NULL,
    cuidador_id    VARCHAR(36) NOT NULL,
    localizacao    VARCHAR(255),
    experiencias   TEXT,
    tempo_atuacao  INT                  COMMENT 'anos de atuação profissional',
    coren          VARCHAR(30),
    descricao      TEXT,
    criado_em      DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_infcuidador_cuidador (cuidador_id),
    CONSTRAINT fk_infcuidador_cuidador
        FOREIGN KEY (cuidador_id) REFERENCES cuidador(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 6. ASSINATURA
-- Plano mensal do Cuidador na plataforma.
-- Relação 1:1 com Cuidador (um plano ativo por vez).
-- ============================================================
CREATE TABLE assinatura (
    id               VARCHAR(36)  NOT NULL,
    cuidador_id      VARCHAR(36)  NOT NULL,
    plano            VARCHAR(50)  NOT NULL,
    valor            FLOAT        NOT NULL,
    data_vencimento  DATE         NOT NULL,
    ativa            BOOLEAN      NOT NULL DEFAULT TRUE,
    criado_em        DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    CONSTRAINT fk_assinatura_cuidador
        FOREIGN KEY (cuidador_id) REFERENCES cuidador(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 7. REDE_APOIO
-- Tabela de junção entre Idoso e Familiar (N:N).
-- Um Idoso pode ter múltiplos Familiares vinculados.
-- ============================================================
CREATE TABLE rede_apoio (
    id           VARCHAR(36) NOT NULL,
    idoso_id     VARCHAR(36) NOT NULL,
    familiar_id  VARCHAR(36) NOT NULL,
    criado_em    DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_rede_apoio (idoso_id, familiar_id),
    CONSTRAINT fk_redeapoio_idoso
        FOREIGN KEY (idoso_id) REFERENCES idoso(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_redeapoio_familiar
        FOREIGN KEY (familiar_id) REFERENCES familiar(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 8. CONDICAO_MEDICA
-- Condições médicas do Idoso (hipertensão, diabetes, etc.).
-- Relação 1:N com Idoso.
-- ============================================================
CREATE TABLE condicao_medica (
    id         VARCHAR(36)  NOT NULL,
    idoso_id   VARCHAR(36)  NOT NULL,
    nome       VARCHAR(150) NOT NULL,
    criado_em  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    CONSTRAINT fk_condicao_idoso
        FOREIGN KEY (idoso_id) REFERENCES idoso(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 9. MEDICAMENTO
-- Medicamentos cadastrados para o Idoso.
-- emTratamento indica se o medicamento ainda está ativo.
-- ============================================================
CREATE TABLE medicamento (
    id                  VARCHAR(36)  NOT NULL,
    idoso_id            VARCHAR(36)  NOT NULL,
    nome                VARCHAR(100) NOT NULL,
    dosagem             VARCHAR(50)  NOT NULL,
    notification_id     VARCHAR(255) NULL,
    foto_url            VARCHAR(255),
    quantidade_estoque  INT          NOT NULL DEFAULT 0,
    em_tratamento       BOOLEAN      NOT NULL DEFAULT TRUE,
    criado_em           DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    CONSTRAINT fk_medicamento_idoso
        FOREIGN KEY (idoso_id) REFERENCES idoso(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 10. ALARME
-- Horários de alerta para cada Medicamento.
-- soneca_ativa: permite adiar o alerta temporariamente.
-- ============================================================
CREATE TABLE alarme (
    id              VARCHAR(36) NOT NULL,
    medicamento_id  VARCHAR(36) NOT NULL,
    horario         TIME        NOT NULL,
    frequencia      VARCHAR(50) NOT NULL COMMENT 'ex: diaria, semanal, especifica',
    soneca_ativa    BOOLEAN     NOT NULL DEFAULT TRUE,
    ativo           BOOLEAN     NOT NULL DEFAULT TRUE,
    criado_em       DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    CONSTRAINT fk_alarme_medicamento
        FOREIGN KEY (medicamento_id) REFERENCES medicamento(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 11. REGISTRO_INGESTAO
-- Registra cada evento de tomada (confirmada, omitida, adiada).
-- usuario_id: quem confirmou (idoso ou cuidador).
-- atualizarEstoque() é responsabilidade da camada de aplicação.
-- ============================================================
CREATE TABLE registro_ingestao (
    id              VARCHAR(36)  NOT NULL,
    medicamento_id  VARCHAR(36)  NOT NULL,
    usuario_id      VARCHAR(36)  NOT NULL COMMENT 'quem confirmou a tomada',
    alarme_id       VARCHAR(36)  NOT NULL,
    data_hora       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status          ENUM('confirmado','omitido','adiado') NOT NULL,

    PRIMARY KEY (id),
    CONSTRAINT fk_regingestao_medicamento
        FOREIGN KEY (medicamento_id) REFERENCES medicamento(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_regingestao_usuario
        FOREIGN KEY (usuario_id) REFERENCES usuario(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_regingestao_alarme
        FOREIGN KEY (alarme_id) REFERENCES alarme(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 12. SINAL_VITAL
-- Registros clínicos: pressão, glicemia, temperatura, oximetria.
-- cuidador_id pode ser NULL quando o próprio idoso registra.
-- ============================================================
CREATE TABLE sinal_vital (
    id           VARCHAR(36) NOT NULL,
    idoso_id     VARCHAR(36) NOT NULL,
    cuidador_id  VARCHAR(36)          COMMENT 'NULL se registrado pelo próprio idoso',
    tipo         VARCHAR(50) NOT NULL COMMENT 'pressao, glicemia, temperatura, oximetria',
    valor        FLOAT       NOT NULL,
    data         DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    CONSTRAINT fk_sinalvital_idoso
        FOREIGN KEY (idoso_id) REFERENCES idoso(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_sinalvital_cuidador
        FOREIGN KEY (cuidador_id) REFERENCES cuidador(id)
        ON DELETE SET NULL ON UPDATE CASCADE
);

-- ============================================================
-- 13. BOTAO_PANICO
-- Cada Idoso tem exatamente um registro (1:1).
-- contatos: JSON com lista de usuario_ids a notificar.
-- data_hora_acionamento: atualizado a cada acionamento.
-- ============================================================
CREATE TABLE botao_panico (
    id                     VARCHAR(36) NOT NULL,
    idoso_id               VARCHAR(36) NOT NULL,
    contatos               JSON        COMMENT 'lista de usuario_id a notificar',
    mensagem_padrao        TEXT,
    data_hora_acionamento  DATETIME    COMMENT 'data/hora do último acionamento',

    PRIMARY KEY (id),
    UNIQUE KEY uq_botaopanico_idoso (idoso_id),
    CONSTRAINT fk_botaopanico_idoso
        FOREIGN KEY (idoso_id) REFERENCES idoso(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);


-- ============================================================
-- 14. COMENTARIO_STATUS
-- Comentários diários sobre o estado geral do Idoso.
-- autor_id pode ser familiar, cuidador ou o próprio idoso.
-- ============================================================
CREATE TABLE comentario_status (
    id         VARCHAR(36) NOT NULL,
    idoso_id   VARCHAR(36) NOT NULL,
    autor_id   VARCHAR(36) NOT NULL COMMENT 'usuario_id do autor do comentário',
    conteudo   TEXT        NOT NULL,
    data_hora  DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    CONSTRAINT fk_comentstatus_idoso
        FOREIGN KEY (idoso_id) REFERENCES idoso(id)
        ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_comentstatus_autor
        FOREIGN KEY (autor_id) REFERENCES usuario(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);

-- ============================================================
-- 15. CONSULTA
-- Compromissos médicos do Idoso com data, local e especialidade.
-- ============================================================
CREATE TABLE consulta (
    id             VARCHAR(36)  NOT NULL,
    idoso_id       VARCHAR(36)  NOT NULL,
    local          VARCHAR(150) NOT NULL,
    especialidade  VARCHAR(100),
    data_hora      DATETIME     NOT NULL,
    status         ENUM('agendada','realizada','cancelada') NOT NULL DEFAULT 'agendada',
    notification_id VARCHAR(255) NULL,
    criado_em      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    CONSTRAINT fk_consulta_idoso
        FOREIGN KEY (idoso_id) REFERENCES idoso(id)
        ON DELETE CASCADE ON UPDATE CASCADE
);


-- ============================================================
-- ÍNDICES DE PERFORMANCE
-- ============================================================

CREATE INDEX idx_medicamento_idoso      ON medicamento(idoso_id);
CREATE INDEX idx_alarme_medicamento     ON alarme(medicamento_id);
CREATE INDEX idx_regingestao_medicamento ON registro_ingestao(medicamento_id);
CREATE INDEX idx_regingestao_status     ON registro_ingestao(status);
CREATE INDEX idx_regingestao_data       ON registro_ingestao(data_hora);
CREATE INDEX idx_sinalvital_idoso_data  ON sinal_vital(idoso_id, data);
CREATE INDEX idx_consulta_idoso_data    ON consulta(idoso_id, data_hora);
CREATE INDEX idx_comentstatus_idoso     ON comentario_status(idoso_id);
CREATE INDEX idx_condicao_idoso         ON condicao_medica(idoso_id);
CREATE INDEX idx_assinatura_cuidador    ON assinatura(cuidador_id);
CREATE INDEX idx_redeapoio_idoso        ON rede_apoio(idoso_id);
CREATE INDEX idx_redeapoio_familiar     ON rede_apoio(familiar_id);



DML: 
-- ============================================================
-- MediTime — DML (Data Manipulation Language)
-- Dados de exemplo baseados nas personas do projeto
-- Compatível com MySQL 8+ / MariaDB 10.6+
-- ============================================================
-- Personas utilizadas:
--   Alice Silva       → Familiar (filha de Sr. José)
--   Lucas Marques     → Familiar (neto de Sr. José, filho de Alice)
--   Sr. José Ribeiro  → Idoso (independente, mora em Curitiba)
--   Dona Dirce Lopes  → Idoso (assistida, mora com a filha)
--   Carla Mendes      → Familiar (filha de Dona Dirce)
--   Marcos Vinícius   → Cuidador (técnico de enfermagem)
-- ============================================================

-- ============================================================
-- 1. USUARIO
-- ============================================================
INSERT INTO usuario (id, nome, email, senha_hash, telefone, tipo_perfil, endereco, data_nascimento) VALUES
-- Familiares
('u-001', 'Alice Silva',    'alice.silva@email.com',   '$2b$12$Kf8Lm3Xp9Qr7Yz2Wn5Jt.hashedAlice',   '(11) 99001-2233', 'familiar', 'Rua das Flores, 142 - São Paulo/SP',   '1979-03-15'),
('u-002', 'Lucas Marques',  'lucas.marques@email.com', '$2b$12$Pm7Nk4Yq8Rs6Xw1Vm4Iu.hashedLucas',   '(11) 98765-4321', 'familiar', 'Rua das Flores, 142 - São Paulo/SP',   '2005-08-22'),
('u-003', 'Carla Mendes',   'carla.mendes@email.com',  '$2b$12$Qn9Lo5Zr7St3Yx0Wm6Jv.hashedCarla',   '(41) 97654-3210', 'familiar', 'Alameda dos Cedros, 88 - Curitiba/PR', '1982-11-07'),

-- Idosos
('u-004', 'José Ribeiro',   'jose.ribeiro@email.com',  '$2b$12$Rp8Mp6As4Tu2Zy9Xn7Kw.hashedJose',    '(41) 96543-2109', 'idoso',    'Av. Sete de Setembro, 210 - Curitiba/PR', '1947-06-03'),
('u-005', 'Dirce Lopes',    'dirce.lopes@email.com',   '$2b$12$Sq9Nq7Bt5Uv3Za8Yo8Lx.hashedDirce',   '(41) 95432-1098', 'idoso',    'Alameda dos Cedros, 88 - Curitiba/PR',    '1957-02-14'),

-- Cuidador
('u-006', 'Marcos Vinicius', 'marcos.cuidador@email.com', '$2b$12$Tr0Or8Cu6Vw4Ab7Zp9My.hashedMarcos', '(41) 94321-0987', 'cuidador', 'Rua XV de Novembro, 330 - Curitiba/PR', '1993-09-18');

-- ============================================================
-- 2. IDOSO
-- ============================================================
INSERT INTO idoso (id, usuario_id, assistido) VALUES
-- Sr. José mora sozinho e é independente (assistido = FALSE)
('i-001', 'u-004', FALSE),
-- Dona Dirce tem Parkinson e precisa de assistência (assistido = TRUE)
('i-002', 'u-005', TRUE);

-- ============================================================
-- 3. FAMILIAR
-- ============================================================
INSERT INTO familiar (id, usuario_id, grau_parentesco) VALUES
('f-001', 'u-001', 'filha'),   -- Alice é filha de Sr. José
('f-002', 'u-002', 'neto'),    -- Lucas é neto de Sr. José
('f-003', 'u-003', 'filha');   -- Carla é filha de Dona Dirce

-- ============================================================
-- 4. CUIDADOR
-- ============================================================
INSERT INTO cuidador (id, usuario_id, assinatura_ativa) VALUES
('c-001', 'u-006', TRUE);   -- Marcos tem assinatura ativa

-- ============================================================
-- 5. INFORMACOES_CUIDADOR
-- ============================================================
INSERT INTO informacoes_cuidador (id, cuidador_id, localizacao, experiencias, tempo_atuacao, coren, descricao) VALUES
(
    'ic-001',
    'c-001',
    'Curitiba/PR — raio de 20km',
    'Cuidado domiciliar de idosos com hipertensão, diabetes e doenças neurológicas. Experiência com Parkinson e Alzheimer em estágio inicial.',
    8,
    'COREN-PR 123456-TE',
    'Técnico de Enfermagem com 8 anos de experiência em cuidado domiciliar. Especialização em Geriatria em andamento. Disponível para turnos de 12h.'
);

-- ============================================================
-- 6. ASSINATURA
-- ============================================================
INSERT INTO assinatura (id, cuidador_id, plano, valor, data_vencimento, ativa) VALUES
('as-001', 'c-001', 'profissional', 79.90, '2025-12-31', TRUE);

-- ============================================================
-- 7. REDE_APOIO
-- ============================================================
INSERT INTO rede_apoio (id, idoso_id, familiar_id) VALUES
-- Sr. José tem Alice e Lucas como rede de apoio
('ra-001', 'i-001', 'f-001'),
('ra-002', 'i-001', 'f-002'),
-- Dona Dirce tem Carla como rede de apoio
('ra-003', 'i-002', 'f-003');

-- ============================================================
-- 8. CONDICAO_MEDICA
-- ============================================================
INSERT INTO condicao_medica (id, idoso_id, nome) VALUES
-- Sr. José: hipertensão e diabetes
('cm-001', 'i-001', 'Hipertensão Arterial Sistêmica'),
('cm-002', 'i-001', 'Diabetes Mellitus Tipo 2'),
-- Dona Dirce: Parkinson em estágio inicial
('cm-003', 'i-002', 'Doença de Parkinson — estágio inicial'),
('cm-004', 'i-002', 'Baixa acuidade visual');

-- ============================================================
-- 9. MEDICAMENTO
-- ============================================================
INSERT INTO medicamento (id, idoso_id, nome, dosagem, foto_url, quantidade_estoque, em_tratamento) VALUES
-- Medicamentos de Sr. José
('m-001', 'i-001', 'Losartana Potássica', '50mg — 1 comprimido', '/fotos/losartana.jpg',  30, TRUE),
('m-002', 'i-001', 'Metformina',          '850mg — 1 comprimido', '/fotos/metformina.jpg', 60, TRUE),
('m-003', 'i-001', 'AAS',                 '100mg — 1 comprimido', '/fotos/aas.jpg',         30, TRUE),
('m-004', 'i-001', 'Atorvastatina',       '20mg — 1 comprimido',  '/fotos/atorva.jpg',      30, TRUE),

-- Medicamentos de Dona Dirce
('m-005', 'i-002', 'Levodopa + Carbidopa', '250/25mg — 1 comprimido', '/fotos/levodopa.jpg', 60, TRUE),
('m-006', 'i-002', 'Clonazepam',           '0,5mg — 1 comprimido',    '/fotos/clona.jpg',    30, TRUE);

-- ============================================================
-- 10. ALARME
-- ============================================================
INSERT INTO alarme (id, medicamento_id, horario, frequencia, soneca_ativa, ativo) VALUES
-- Alarmes de Sr. José
('al-001', 'm-001', '07:00:00', 'diaria', TRUE,  TRUE),  -- Losartana: manhã
('al-002', 'm-002', '07:30:00', 'diaria', TRUE,  TRUE),  -- Metformina: café da manhã
('al-003', 'm-002', '12:30:00', 'diaria', TRUE,  TRUE),  -- Metformina: almoço
('al-004', 'm-002', '19:30:00', 'diaria', TRUE,  TRUE),  -- Metformina: jantar
('al-005', 'm-003', '08:00:00', 'diaria', FALSE, TRUE),  -- AAS: manhã (sem soneca)
('al-006', 'm-004', '22:00:00', 'diaria', FALSE, TRUE),  -- Atorvastatina: noite

-- Alarmes de Dona Dirce
('al-007', 'm-005', '07:00:00', 'diaria', TRUE, TRUE),   -- Levodopa: manhã
('al-008', 'm-005', '13:00:00', 'diaria', TRUE, TRUE),   -- Levodopa: tarde
('al-009', 'm-005', '19:00:00', 'diaria', TRUE, TRUE),   -- Levodopa: noite
('al-010', 'm-006', '22:00:00', 'diaria', FALSE, TRUE);  -- Clonazepam: noite

-- ============================================================
-- 11. REGISTRO_INGESTAO
-- ============================================================
INSERT INTO registro_ingestao (id, medicamento_id, usuario_id, alarme_id, data_hora, status) VALUES
-- Sr. José confirmando suas tomadas (usuario = u-004 = próprio idoso)
('ri-001', 'm-001', 'u-004', 'al-001', '2025-05-07 07:03:00', 'confirmado'),
('ri-002', 'm-002', 'u-004', 'al-002', '2025-05-07 07:32:00', 'confirmado'),
('ri-003', 'm-002', 'u-004', 'al-003', '2025-05-07 12:35:00', 'confirmado'),
('ri-004', 'm-003', 'u-004', 'al-005', '2025-05-07 08:01:00', 'confirmado'),
('ri-005', 'm-004', 'u-004', 'al-006', '2025-05-07 22:05:00', 'omitido'),   -- esqueceu!
('ri-006', 'm-002', 'u-004', 'al-004', '2025-05-07 19:55:00', 'adiado'),    -- adiou o jantar

-- Marcos confirmando para Dona Dirce (usuario = u-006 = cuidador)
('ri-007', 'm-005', 'u-006', 'al-007', '2025-05-07 07:05:00', 'confirmado'),
('ri-008', 'm-005', 'u-006', 'al-008', '2025-05-07 13:02:00', 'confirmado'),
('ri-009', 'm-006', 'u-006', 'al-010', '2025-05-07 22:00:00', 'confirmado'),
-- Dose da tarde não administrada
('ri-010', 'm-005', 'u-006', 'al-009', '2025-05-07 19:00:00', 'omitido');

-- ============================================================
-- 12. SINAL_VITAL
-- ============================================================
INSERT INTO sinal_vital (id, idoso_id, cuidador_id, tipo, valor, data) VALUES
-- Sr. José medindo sozinho (cuidador_id = NULL)
('sv-001', 'i-001', NULL,    'pressao_sistolica',  138.0, '2025-05-07 07:10:00'),
('sv-002', 'i-001', NULL,    'pressao_diastolica',  88.0, '2025-05-07 07:10:00'),
('sv-003', 'i-001', NULL,    'glicemia',           115.0, '2025-05-07 07:15:00'),

-- Marcos medindo Dona Dirce (cuidador_id = c-001)
('sv-004', 'i-002', 'c-001', 'pressao_sistolica',  125.0, '2025-05-07 08:00:00'),
('sv-005', 'i-002', 'c-001', 'pressao_diastolica',  80.0, '2025-05-07 08:00:00'),
('sv-006', 'i-002', 'c-001', 'temperatura',          36.7, '2025-05-07 08:05:00');

-- ============================================================
-- 13. BOTAO_PANICO
-- ============================================================
INSERT INTO botao_panico (id, idoso_id, contatos, mensagem_padrao, data_hora_acionamento) VALUES
-- Sr. José: notifica Alice (u-001) e Lucas (u-002)
(
    'bp-001',
    'i-001',
    '["u-001", "u-002"]',
    'EMERGÊNCIA! Sr. José precisou acionar o botão de pânico. Por favor entrem em contato imediatamente.',
    NULL
),
-- Dona Dirce: notifica Carla (u-003) e Marcos (u-006)
(
    'bp-002',
    'i-002',
    '["u-003", "u-006"]',
    'EMERGÊNCIA! Dona Dirce precisou acionar o botão de pânico. Por favor entrem em contato imediatamente.',
    NULL
);

-- ============================================================
-- 14. COMENTARIO_STATUS
-- ============================================================
INSERT INTO comentario_status (id, idoso_id, autor_id, conteudo, data_hora) VALUES
-- Alice comentando sobre o pai
('cs-001', 'i-001', 'u-001', 'Pai pareceu bem disposto hoje na ligação. Disse que tomou todos os remédios da manhã.', '2025-05-07 09:00:00'),

-- Lucas comentando
('cs-002', 'i-001', 'u-002', 'Liguei pro vô à tarde. Ele estava lendo e disse que estava ótimo. Só esqueceu a estatina à noite mesmo.', '2025-05-07 22:30:00'),

-- Marcos comentando sobre Dona Dirce
('cs-003', 'i-002', 'u-006', 'Plantão da manhã tranquilo. Dona Dirce apresentou tremores leves ao acordar, mas melhorou após a primeira dose de Levodopa. Pressão estável.', '2025-05-07 10:00:00'),

-- Carla comentando sobre a mãe
('cs-004', 'i-002', 'u-003', 'Mãe estava mais agitada à tarde. Marcos já avisou. Vou passar lá amanhã cedo.', '2025-05-07 18:00:00');

-- ============================================================
-- 15. CONSULTA
-- ============================================================
INSERT INTO consulta (id, idoso_id, local, especialidade, data_hora, status) VALUES
-- Consultas de Sr. José
('co-001', 'i-001', 'Clínica CardioVida — Curitiba/PR',    'Cardiologia',    '2025-05-15 10:00:00', 'agendada'),
('co-002', 'i-001', 'UPA Bairro Novo — Curitiba/PR',       'Clínica Geral',  '2025-04-10 09:30:00', 'realizada'),

-- Consultas de Dona Dirce
('co-003', 'i-002', 'Hospital de Clínicas — Curitiba/PR',  'Neurologia',     '2025-05-20 14:00:00', 'agendada'),
('co-004', 'i-002', 'Clínica OftalmoCentro — Curitiba/PR', 'Oftalmologia',   '2025-04-25 11:00:00', 'realizada');