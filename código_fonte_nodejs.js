const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '',
  database: 'IMOBILIARIA',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
}).promise();

async function buscarDadosCompletos() {
  const sql = `
    SELECT
      IMOVEL.ID_imovel,
      INFO_IMOVEL.tipo_imovel,
      FINANCEIRO.dinheiro_imovel,
      FINANCEIRO.data_pagamento
    FROM FINANCEIRO
    JOIN IMOVEL ON FINANCEIRO.codigo_imovel = IMOVEL.ID_imovel
    JOIN INFO_IMOVEL ON IMOVEL.ID_imovel = INFO_IMOVEL.ID_imovel;
  `;
  const [rows] = await pool.query(sql);
  return rows;
}

app.get('/total-por-imovel', async (req, res) => {
  try {
    const dados = await buscarDadosCompletos();
    
    const somaPorImovel = dados.reduce((acumulador, item) => {
      const id = item.ID_imovel;
      const valor = parseFloat(item.dinheiro_imovel);
      
      if (!acumulador[id]) {
        acumulador[id] = 0;
      }
      acumulador[id] += valor;
      
      return acumulador;
    }, {});

    res.status(200).json(somaPorImovel);
  } catch (err) {
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

app.get('/total-por-mes', async (req, res) => {
  try {
    const dados = await buscarDadosCompletos();

    const totalPorMes = dados.reduce((acc, item) => {
      const data = new Date(item.data_pagamento);
      const mesAno = `${String(data.getMonth() + 1).padStart(2, '0')}/${data.getFullYear()}`;
      const valor = parseFloat(item.dinheiro_imovel);

      if (!acc[mesAno]) {
        acc[mesAno] = 0;
      }
      acc[mesAno] += valor;

      return acc;
    }, {});
    
    res.status(200).json(totalPorMes);
  } catch (err) {
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

app.get('/percentual-por-tipo', async (req, res) => {
  try {
    const dados = await buscarDadosCompletos();
    const totalTransacoes = dados.length;

    const contagemPorTipo = dados.reduce((acc, item) => {
      const tipo = item.tipo_imovel;
      if (!acc[tipo]) {
        acc[tipo] = 0;
      }
      acc[tipo]++;
      return acc;
    }, {});
    
    const percentualPorTipo = {};
    for (const tipo in contagemPorTipo) {
      const percentual = (contagemPorTipo[tipo] / totalTransacoes) * 100;
      percentualPorTipo[tipo] = `${percentual.toFixed(2)} %`;
    }

    res.status(200).json(percentualPorTipo);
  } catch (err) {
    res.status(500).json({ error: 'Erro no servidor' });
  }
});

app.listen(port, () => {
  console.log(`**Servidor rodando em http://localhost:${port}**`);
});