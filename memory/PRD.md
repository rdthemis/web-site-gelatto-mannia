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

## Backlog
- Número real do WhatsApp/telefone, endereço e redes sociais (hoje são placeholders do projeto original)
- Painel admin: navegação entre telas e botão Sair (layout do admin não está ligado às páginas)
- Permissões do EDITOR no admin
