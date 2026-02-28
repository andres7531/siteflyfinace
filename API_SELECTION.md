# Seleção de APIs - Fly Finance

## APIs Selecionadas

### 1. CoinGecko API (Criptomoedas e Bitcoin)

**URL Base**: `https://api.coingecko.com/api/v3` (Free tier)

**Características**:
- ✅ Gratuita e sem autenticação obrigatória
- ✅ Mais de 18.000 criptomoedas listadas
- ✅ Dados de preços em tempo real
- ✅ Dados históricos disponíveis
- ✅ Dados de mercado (market cap, volume, etc.)
- ✅ Sem limite de requisições documentado (rate limit: ~10-50 req/min para free tier)

**Endpoints Principais**:
- `GET /simple/price` - Preços simples de criptomoedas
- `GET /coins/list` - Lista de todas as moedas
- `GET /coins/{id}` - Dados detalhados de uma moeda
- `GET /coins/{id}/market_chart` - Gráficos de mercado
- `GET /global` - Dados globais do mercado cripto

**Exemplo de Uso**:
```javascript
// Preço do Bitcoin em USD e BRL
fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,brl')
  .then(res => res.json())
  .then(data => console.log(data));
// Retorna: { bitcoin: { usd: 65000, brl: 350000 } }
```

---

### 2. Alpha Vantage (Ações e Forex)

**URL Base**: `https://www.alphavantage.co/query`

**Características**:
- ✅ Gratuita com API key (obter em https://www.alphavantage.co/api)
- ✅ Dados de ações US, Europa, Ásia
- ✅ Dados de Forex (moedas)
- ✅ Dados de criptomoedas
- ✅ Indicadores técnicos
- ✅ Limite: 5 requisições por minuto (free tier)

**Endpoints Principais**:
- `GLOBAL_QUOTE` - Cotação atual de uma ação
- `CURRENCY_EXCHANGE_RATE` - Taxa de câmbio entre moedas
- `INTRADAY` - Dados intraday de ações
- `DAILY` - Dados diários de ações
- `CRYPTO_RATING` - Ratings de criptomoedas

**Exemplo de Uso**:
```javascript
// Cotação atual da Apple
fetch('https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=AAPL&apikey=YOUR_API_KEY')
  .then(res => res.json())
  .then(data => console.log(data));
```

---

### 3. Finnhub API (Ações Globais)

**URL Base**: `https://finnhub.io/api/v1`

**Características**:
- ✅ Gratuita com API key (obter em https://finnhub.io)
- ✅ Dados de ações de 65.000+ empresas globais
- ✅ Dados de forex (moedas)
- ✅ Dados de criptomoedas
- ✅ Dados históricos de 30+ anos
- ✅ Limite: 60 requisições por minuto (free tier)

**Endpoints Principais**:
- `GET /quote` - Cotação atual de uma ação
- `GET /forex/symbol` - Dados de forex
- `GET /crypto/candle` - Dados de criptomoedas
- `GET /stock/candle` - Dados históricos de ações
- `GET /stock/profile2` - Perfil da empresa

**Exemplo de Uso**:
```javascript
// Cotação atual da Microsoft
fetch('https://finnhub.io/api/v1/quote?symbol=MSFT&token=YOUR_API_KEY')
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Comparação de APIs

| Aspecto | CoinGecko | Alpha Vantage | Finnhub |
|---------|-----------|---------------|---------|
| **Criptomoedas** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Ações** | ❌ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Forex** | ❌ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Autenticação** | Não obrigatória | API Key | API Key |
| **Rate Limit** | ~10-50/min | 5/min | 60/min |
| **Dados Históricos** | ✅ | ✅ | ✅ (30+ anos) |
| **Facilidade de Uso** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |

---

## Estratégia de Integração

### Frontend (Fly Finance)

1. **Componente de Criptomoedas**:
   - Usar CoinGecko API diretamente (sem autenticação)
   - Exibir Bitcoin, Ethereum e top 10 criptomoedas
   - Atualizar a cada 60 segundos

2. **Componente de Ações**:
   - Usar Finnhub API para ações globais
   - Exibir índices principais (AAPL, MSFT, GOOGL, AMZN, etc.)
   - Exibir índices de bolsas (S&P 500, NASDAQ, etc.)

3. **Componente de Forex**:
   - Usar Alpha Vantage ou Finnhub para taxas de câmbio
   - Exibir pares principais (USD/BRL, EUR/USD, GBP/USD, etc.)

4. **Cache Local**:
   - Armazenar dados em localStorage/sessionStorage
   - Atualizar a cada 60-120 segundos
   - Mostrar timestamp da última atualização

---

## Próximos Passos

1. ✅ Pesquisar e selecionar APIs
2. ⏳ Gerar imagens para o design
3. ⏳ Desenvolver componentes React
4. ⏳ Integrar APIs
5. ⏳ Testar e entregar
