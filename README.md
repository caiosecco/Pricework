# Site PRICEWORK

Site estático: abra `index.html` no navegador ou publique o conteúdo desta pasta em qualquer hospedagem. Não há etapa de compilação; edite os arquivos diretamente.

```
site/
├─ index.html          página do produto
├─ setup.html          instalação inicial e ajuda
├─ css/
│  ├─ base.css         estilos comuns às duas páginas
│  ├─ home.css         estilos da página do produto
│  └─ setup.css        estilos da página de instalação
├─ js/
│  ├─ common.js        ampliar imagem e abrir respostas da ajuda
│  └─ home.js          simulador, foto/ilustração do kit e abas
├─ img/
│  ├─ produto/         terminal e kit
│  ├─ painel/          telas do sistema
│  └─ instalacao/      telas e desenhos do passo a passo
└─ downloads/
   └─ Pricework-Setup.exe
```

## Manutenção

- **Novo instalador:** copie `Server/Pricework-Setup.exe` para `downloads/` e atualize a versão e o tamanho em `setup.html`.
- **Trocar uma imagem:** substitua o arquivo em `img/` mantendo o nome.
- **Cabeçalho, rodapé e botão do WhatsApp:** estão repetidos em cada página; altere nas duas.
- **Número do suporte:** procure por `wa.me` em `index.html` e `setup.html`.
