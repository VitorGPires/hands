CREATE DATABASE IF NOT EXISTS IMOBILIARIA;
USE IMOBILIARIA;

CREATE TABLE IF NOT EXISTS IMOVEL (
    ID_imovel INT(11) NOT NULL AUTO_INCREMENT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS INFO_IMOVEL (
    ID_imovel INT NOT NULL,
    tipo_imovel ENUM ('apartamento', 'casa', 'galpao', 'terreno', 'comercial') NOT NULL,
    descricao_imovel VARCHAR(300) NOT NULL,
    PRIMARY KEY (ID_imovel),
    FOREIGN KEY (ID_imovel) REFERENCES IMOVEL(ID_imovel)
);

CREATE TABLE IF NOT EXISTS FINANCEIRO (
    id_pagamento INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    codigo_imovel INT(11) NOT NULL,
    dinheiro_imovel DECIMAL(8,2) NOT NULL,
    data_pagamento DATE,
    FOREIGN KEY (codigo_imovel) REFERENCES IMOVEL(ID_imovel)
);

SELECT
    IMOVEL.ID_imovel,
    INFO_IMOVEL.tipo_imovel,
    FINANCEIRO.id_pagamento,
    FINANCEIRO.dinheiro_imovel,
    FINANCEIRO.data_pagamento
FROM FINANCEIRO
JOIN IMOVEL ON FINANCEIRO.codigo_imovel = IMOVEL.ID_imovel
JOIN INFO_IMOVEL ON IMOVEL.ID_imovel = INFO_IMOVEL.ID_imovel;





