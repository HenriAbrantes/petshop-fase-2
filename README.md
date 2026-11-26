# Patas & Companhia Pet Shop — Fase 2

Projeto acadêmico de Fundamentos de Sistemas Web (PUCRS), continuação da fase 1. Petshop fictício em Porto Alegre.

## Arquivos

- `index.html`: apresentação, relógio JavaScript e carrossel controlado.
- `produtos.html`: catálogo com seis itens em três categorias.
- `servicos.html`: banho, tosa, preços e modalidades de transporte.
- `agendamento.html`: cadastro do tutor e pet e demonstração de agendamento.
- `ajuda.html`: instruções e limitações.
- `css/styles.css`: estilos responsivos e foco visível.
- `js/main.js`: relógio, carrossel, validação e resumo demonstrativo.
- `images/`: ilustrações SVG locais da fase 1.

## Abrir localmente

Abra `index.html` em um navegador. Bootstrap 5.3.3 é carregado por CDN, então a conexão à internet permite o estilo e o menu responsivo do framework; os estilos próprios continuam locais.

## Publicar com GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos desta pasta para a raiz do repositório.
2. Em **Settings → Pages**, escolha publicar da branch principal e da pasta raiz (`/`).
3. Salve e aguarde o GitHub Pages publicar. O endereço será informado pelo próprio GitHub.

Nenhuma conta ou publicação foi criada por este projeto.

## Ajustes realizados na fase 2

Foram adicionados CSS responsivo, componentes Bootstrap, navegação consistente, carrossel manual sem autoplay, relógio com data/hora local, formulário com validação básica e explicação de que a confirmação é simulada. Incluídos campos do tutor e pet, modalidade de transporte e data/hora limitadas ao expediente. As imagens têm texto alternativo; foram adicionados link para pular ao conteúdo, landmarks semânticos, foco visível e rótulos. A página Ajuda agora explica o fluxo e as limitações. Os links são relativos para compatibilidade com GitHub Pages.

## Limitações

O formulário é apenas front-end: não envia, não armazena dados e não cria agendamento real. CPF tem validação de formato simples, não valida dígitos verificadores. Preços são os valores fictícios da fase 1 e devem ser confirmados com a equipe do petshop fictício.
