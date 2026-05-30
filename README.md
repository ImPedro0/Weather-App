# Weather-App

Um projeto simples de previsão do tempo desenvolvido com o objetivo de estudar o consumo de APIs em aplicações. Desenvolvido para fins educacionais com foco em backend.

## Sobre

Esta aplicação executa uma consulta de previsão do tempo diretamente pelo terminal. O usuário informa uma cidade e o programa realiza uma requisição para a API OpenWeatherMap, retornando os dados meteorológicos da localização informada.

## Funcionalidades

- Consulta de clima por cidade
- Consumo de API REST
- Uso de variáveis de ambiente para proteger a chave da API
- Requisições assíncronas com `async/await`
- Entrada de dados via terminal

## Ferramentas Utilizadas

- Node.js
- JavaScript (ES Modules)
- OpenWeatherMap API
- dotenv

## Instalação

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/previsao-tempo.git
```

Acesse a pasta do projeto:

```bash
cd previsao-tempo
```

Instale as dependências:

```bash
npm install
```

## Configuração

Crie um arquivo `.env` na raiz do projeto:

```env
API_KEY=sua_chave_da_api
```

Para obter uma chave de API:

1. Crie uma conta na OpenWeatherMap.
2. Gere uma chave de API.
3. Adicione a chave ao arquivo `.env`.

## Executando o Projeto

Execute o comando:

```bash
node index.js
```

Exemplo:

```text
Digite a localização (cidade, sigla do país): Juiz de Fora,BR
```

Resposta:

```json
{
  "coord": {
    "lon": -43.35,
    "lat": -21.76
  },
  "weather": [
    {
      "main": "Clouds",
      "description": "nuvens dispersas"
    }
  ],
  "main": {
    "temp": 23.5,
    "humidity": 68
  }
}
```

##  Objetivo

Este projeto foi criado com fins de estudo para praticar:

- Consumo de APIs REST
- Manipulação de respostas JSON
- Programação assíncrona em JavaScript
- Uso de variáveis de ambiente
- Interação com o usuário via terminal
