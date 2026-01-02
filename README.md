<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Rodar e publicar a aplicação

Este repositório contém tudo que você precisa para executar a aplicação localmente.

## Rodar localmente

**Pré-requisitos:** Node.js

1. Instale as dependências:
   `npm install`
2. Crie um arquivo `.env.local` e defina sua chave de API em `AI_API_KEY` (ou outra variável usada pelo seu provedor de AI)
3. Inicie a aplicação em modo de desenvolvimento:
   `npm run dev`

Para gerar o build de produção:

```
npm run build
npm run preview
```

> Observação: esta aplicação pode ser integrada a diferentes provedores de serviços de IA. Ajuste a variável de ambiente e as configurações conforme o provedor que você escolher.
