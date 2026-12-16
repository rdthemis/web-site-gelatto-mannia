# PRD - Gelatto Mannia (site em produção)

## Pedido original
Upgrade visual do site em produção (Next.js 16 + Prisma/Postgres + S3) sem mexer nas regras de negócio, usando como referência o frontend do projeto site_gelatto_Mannia (repo privado rdthemis/site_gelatto_Mannia).

## Escolhas do usuário
- Visual completo (cores, fontes, layout, header, footer, animações)
- Textos, imagens e logo atuais mantidos

## Implementado (16/12/2026)
- Paleta: azul royal #2E3192, dourado #F5A623, coral #FF8F8F, creme #FFFCF5; fontes Fraunces + Nunito (só no site público, admin intacto)
- Header fixo transparente sobre o hero na home, branco ao rolar; menu mobile
- Hero tela cheia com carrossel (fotos da galeria do banco), Ken Burns, pontos e indicador de rolagem
- Seções com títulos sublinhados em gradiente, animação de entrada ao rolar
- Cards de sabores no estilo da referência (selo de destaque), filtros em pílula
- Curiosidades em acordeão, galeria com overlay, contato/parceiros com formulário glass
- Rodapé azul royal, botão flutuante do WhatsApp e voltar ao topo
- Nenhuma API, schema ou regra alterada

## Implementado (16/12/2026 - parte 2)
- Contatos reais centralizados em src/lib/loja.ts: WhatsApp 5544998264006 / (44) 99826-4006, Rua Caraíba, 126, Centro, Corumbataí do Sul - PR, link do Google Maps
- Painel admin: páginas movidas para src/app/admin/(painel)/ com layout (menu lateral, menu mobile, botão Sair); cards da visão geral viraram links

## Backlog
- Links reais do Instagram/Facebook (editar LOJA em src/lib/loja.ts)
- Permissões do EDITOR no admin

## Implementado (16/12/2026 - parte 3)
- Galeria em tela cheia (src/components/site/gallery-lightbox.tsx): toque/clique abre a foto, setas, teclado (← → Esc), deslizar no celular, contador e legenda
- Galeria na home: faixa com as 8 fotos mais recentes (rolagem lateral), abre o mesmo visualizador em tela cheia; link "Ver galeria completa"
- Fotos nos produtos: foto principal com botão "Ampliar", miniaturas trocam a foto principal, tela cheia com o mesmo visualizador (src/components/site/photo-viewer.tsx compartilhado com a galeria)
