# Ordinal API Reference

Este documento descreve o passo a passo detalhado de como integrar a API do **Ordiscan** no projeto **RuneForecast** utilizando o **Cursor AI**. Aqui estão as informações sobre como obter dados essenciais da API e exibi-los no front-end.

---

## Endpoints Principais da API do Ordiscan

### 1. Rune Balances

**Endpoint:**

```http
GET /v1/address/{bitcoin-address}/runes
```

**Descrição:**

Este endpoint retorna o saldo de todos os Runes para um endereço Bitcoin. Cada Rune é representado por um objeto contendo o nome do token e a quantidade mantida pelo endereço.

**Parâmetros:**

- `bitcoin-address`: (string) Endereço Bitcoin válido, no formato **bc1**.

**Resposta:**

- Um array de objetos contendo:
  - `name`: (string) Nome do Rune.
  - `balance`: (string) Saldo do Rune (formatado como string devido ao possível tamanho grande dos valores).

**Exemplo de Resposta:**

```json
{
  "data": [
    {
      "name": "UNCOMMONGOODS",
      "balance": "10"
    },
    {
      "name": "RSICGENESISRUNE",
      "balance": "100000"
    },
    {
      "name": "DOGGOTOTHEMOON",
      "balance": "300000"
    }
  ]
}
```

**Como Utilizar no Projeto:**

No projeto, você deve utilizar este endpoint para buscar o saldo de Runes de um determinado endereço e exibi-los na interface do usuário. Cada Rune retornado pode ser exibido em um **card** individual mostrando o `name` e o `balance` no frontend.

### 2. Rune Info

**Endpoint:**

```http
GET /v1/rune/{name}
```

**Descrição:**

Este endpoint retorna informações detalhadas sobre um Rune específico. Ele inclui dados como o nome completo do Rune, seu ID único e o símbolo.

**Parâmetros:**

- `name`: (string) O nome único do Rune sem espaços.

**Resposta:**

- Um objeto contendo:
  - `id`: (string) ID único do Rune.
  - `name`: (string) Nome único do Rune.
  - `formatted_name`: (string) Nome formatado com espaços.
  - `mint_count_cap`: (string) Limite de emissão do Rune.
  - `symbol`: (string) Símbolo do Rune.

**Exemplo de Resposta:**

```json
{
  "data": {
    "id": "1:0",
    "name": "UNCOMMONGOODS",
    "formatted_name": "UNCOMMON GOODS",
    "mint_count_cap": "340282366920938463463374607431768211455",
    "symbol": "🧸"
  }
}
```

**Como Utilizar no Projeto:**

Este endpoint pode ser usado para mostrar informações detalhadas sobre um Rune quando o usuário clicar em um card ou modal. Exibir o `formatted_name`, `symbol` e o `mint_count_cap` em uma seção de detalhes ou no modal de simulação de preços.

### 3. Rune Market Info

**Endpoint:**

```http
GET /v1/rune/{name}/market
```

**Descrição:**

Este endpoint retorna o preço e o valor de mercado de um Rune específico. Você pode usar essas informações para exibir o preço atual em satoshis e dólares, além do market cap em BTC e USD.

**Parâmetros:**

- `name`: (string) O nome único do Rune sem espaços.

**Resposta:**

- Um objeto contendo:
  - `price_in_sats`: (number) Preço de uma unidade do Rune em satoshis (1 BTC = 100.000.000 sats).
  - `price_in_usd`: (number) Preço de uma unidade do Rune em dólares americanos.
  - `market_cap_in_btc`: (number) Market cap do Rune em Bitcoin.
  - `market_cap_in_usd`: (number) Market cap do Rune em dólares americanos.

**Exemplo de Resposta:**

```json
{
  "data": {
    "price_in_sats": 4.15,
    "price_in_usd": 0.002529,
    "market_cap_in_btc": 4150,
    "market_cap_in_usd": 252851200
  }
}
```

**Como Utilizar no Projeto:**

No **RuneForecast**, utilize esse endpoint para exibir os preços dos Runes em USD e satoshis, além do market cap em BTC e USD nos cards e gráficos de análise. Essas informações podem ser úteis tanto para exibir no card quanto no modal de simulação de preço.

---

## Implementando no Frontend (Next.js e React)

Aqui está o passo a passo de como buscar e utilizar os dados da API.

### 1. Utilizando o `fetch` para Obter Rune Balances

**Exemplo de Código:**

```javascript
import { useEffect, useState } from 'react';

const RunesList = () => {
  const [runes, setRunes] = useState([]);
  const address = 'bc1examplewalletaddress';  // Substitua pelo endereço Bitcoin real

  useEffect(() => {
    const fetchRunes = async () => {
      try {
        const response = await fetch(`https://api.ordiscan.com/v1/address/\${address}/runes`, {
          headers: {
            'Authorization': 'Bearer {token}'  // Substitua pelo seu token de autenticação
          }
        });
        const data = await response.json();
        setRunes(data.data);
      } catch (error) {
        console.error('Erro ao buscar os runes:', error);
      }
    };

    fetchRunes();
  }, []);

  return (
    <div>
      {runes.map((rune) => (
        <div key={rune.name}>
          <h2>{rune.name}</h2>
          <p>Value: {rune.balance}</p>
        </div>
      ))}
    </div>
  );
};

export default RunesList;
```

### 2. Buscar Dados de Market Info por Rune

**Exemplo de Código:**

```javascript
const fetchRuneMarketInfo = async (runeName) => {
  try {
    const response = await fetch(`https://api.ordiscan.com/v1/rune/\${runeName}/market`, {
      headers: {
        'Authorization': 'Bearer {token}'  // Substitua pelo seu token de autenticação
      }
    });
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Erro ao buscar os dados de mercado:', error);
    return null;
  }
};

// Uso no componente
const runeMarketData = await fetchRuneMarketInfo('DOGGOTOTHEMOON');
console.log(runeMarketData);
```

# Hiro API Integration for Balance Data

We are now integrating the Hiro API to fetch the balance (amount of tokens) for a given address. This data will be combined with the price information from the Ordiscan API to calculate the total value in USD.

## Hiro API Endpoint

- **Endpoint**: `/runes/v1/addresses/{address}/balances`
- **Method**: GET

### Description:

This endpoint retrieves the balance (amount of tokens) associated with a given Bitcoin address.

### Query Parameters:

- **address**: (Required) The Bitcoin address for which the balance needs to be fetched.
- **offset**: (Optional) The offset for paginated results.
- **limit**: (Optional) The number of results per page. Maximum of 60.

### Example:

```bash
curl -X GET "https://api.hiro.so/runes/v1/addresses/{address}/balances?offset=0&limit=1"
```

### Response Format:

```json
{
  "limit": 1,
  "offset": 0,
  "total": 1,
  "results": [
    {
      "rune": {
        "id": "doggotothemoon",
        "symbol": "🐕",
      },
      "address": "bc1qexampleaddress...",
      "balance": "237.28K"
    }
  ]
}
```

### How to Use:

1. **Fetch the balance** from the Hiro API using the endpoint `/runes/v1/addresses/{address}/balances`.
2. **Fetch the price** from the Ordiscan API using the endpoint `/v1/rune/{name}/market`.
3. Multiply the `balance` from Hiro by the `price_in_usd` from Ordiscan to get the total value in USD.

### Example Workflow:

1. **Hiro API** returns the following balance for a rune:
   - `balance`: "237.28K"

2. **Ordiscan API** returns the following price:
   - `price_in_usd`: 0.37

3. **Calculate Total Value**:
   - Total Value = `237.28K * 0.37` = $87.79K

This workflow ensures that we are accurately calculating the total value of tokens by combining balance data from the Hiro API and price data from the Ordiscan API.



# Updated Handling for Balance and Value Calculation

## 1. Formatação do Balance

Quando o valor do balance é recebido da API Hiro, ele vem com várias casas decimais, como "1528962.200000". Para garantir que esse valor seja exibido corretamente com duas casas decimais, é necessário usar `parseFloat()` e `toFixed(2)` para formatar o número.

### Exemplo de Formatação do Balance:

```javascript
const balance = parseFloat(data.results[0].balance).toFixed(2);
```

Isso converte o balance recebido em um número de ponto flutuante e o formata com apenas duas casas decimais, como "1528962.20".

---

## 2. Correção do Cálculo do Value

O cálculo do **Value** (valor total) deve levar em consideração o balance já formatado com duas casas decimais. O Value é calculado multiplicando o balance pelo **price_in_usd** e o resultado também é formatado para garantir que tenha apenas duas casas decimais.

### Exemplo de Cálculo do Value:

```javascript
const totalValue = (balance * price_in_usd).toFixed(2);
```

Neste caso, o **balance** já é o valor formatado (com duas casas decimais), e o **price_in_usd** é obtido da API que fornece o preço.

---

## 3. Exemplo Completo no Código:

Aqui está um exemplo de como processar o **balance** e o **Value** no código usando as APIs Hiro e Ordiscan:

```javascript
useEffect(() => {
  const fetchBalanceAndValue = async () => {
    try {
      // Fetch balance from Hiro API
      const response = await fetch(`https://api.hiro.so/runes/v1/addresses/${address}/balances`);
      const data = await response.json();

      // Formatar o balance para ter apenas duas casas decimais
      const formattedBalance = parseFloat(data.results[0].balance).toFixed(2);

      // Fetch price from Ordiscan API (ou qualquer outra API)
      const priceResponse = await fetch(`https://api.ordiscan.com/v1/rune/${runeId}/market`);
      const priceData = await priceResponse.json();
      const priceInUsd = priceData.price_in_usd;

      // Calcular o valor total (Value) baseado no balance formatado
      const totalValue = (formattedBalance * priceInUsd).toFixed(2); // Formatar o valor final com 2 casas decimais

      // Atualiza o estado com os valores formatados
      setBalance(formattedBalance);  // Balance formatado
      setValue(totalValue);  // Value calculado e formatado
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  fetchBalanceAndValue();
}, [address, runeId]);
```

---

## 4. Conclusão:

- O **balance** será exibido com duas casas decimais.
- O **Value** será calculado corretamente usando o balance formatado e o price_in_usd.
- Ambos os valores serão exibidos de forma consistente com duas casas decimais na interface do usuário.
