import "dotenv/config"
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
})

const catalogo = [
  {
    name: "Potes",
    slug: "potes",
    itens: [
      { name: "Creme com Morango", description: "Base de creme fresca com morangos macerados na hora.", highlight: "Clássico" },
      { name: "Chocolate Belga 70%", description: "Cacau intenso com lascas de chocolate meio amargo.", highlight: "Mais pedido" },
      { name: "Pistache Torrado", description: "Pasta de pistache siciliano, salpicada com castanhas." },
      { name: "Ninho com Ameixa", description: "Creme de leite em pó com calda de ameixa artesanal." },
    ],
  },
  {
    name: "Picolés",
    slug: "picoles",
    itens: [
      { name: "Morango Natural", description: "Só fruta e um toque de limão. Sem corante.", highlight: "Sem açúcar" },
      { name: "Coco Queimado", description: "Coco caramelizado na panela de cobre, receita da casa." },
      { name: "Limão com Manjericão", description: "Azedinho refrescante com ervas frescas." },
    ],
  },
  {
    name: "Açaí",
    slug: "acai",
    itens: [
      { name: "Açaí 500ml", description: "Polpa batida na hora, textura cremosa e gelada.", highlight: "Energia" },
      { name: "Açaí com Cupuaçu", description: "Blend do Norte com cupuaçu cremoso." },
      { name: "Açaí Zero Açúcar", description: "Sem adição de açúcar, com banana e granola." },
    ],
  },
  {
    name: "Milkshakes",
    slug: "milkshakes",
    itens: [
      { name: "Ovomaltine Cremoso", description: "Sorvete de baunilha, calda de chocolate e crocante.", highlight: "Favorito" },
      { name: "Morango com Chantilly", description: "Morangos frescos batidos com creme de leite." },
      { name: "Doce de Leite com Café", description: "Café coado na hora com doce de leite argentino." },
    ],
  },
]

const curiosidades = [
  { title: "O sorvete é mais antigo que o Brasil", body: "Registros chineses do século VII já descrevem misturas geladas de leite e arroz servidas na corte. A receita chegou à Europa pela Itália no século XVI." },
  { title: "Por que o sorvete é cremoso", body: "O segredo está no ar incorporado durante o batimento. Quanto mais ar bem distribuído, mais macia é a textura. Sorvete artesanal costuma ter menos ar e sabor mais concentrado." },
  { title: "A temperatura ideal de servir", body: "Entre -12°C e -14°C. Mais gelado que isso e o sorvete fica duro demais para revelar aroma; mais quente, derrete rápido demais." },
  { title: "O cone nasceu por acaso", body: "Na Feira de Saint Louis de 1904, um vendedor de waffles enrolou a massa em forma de tubo para ajudar um sorveteiro vizinho que ficou sem pratos." },
]

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@gelattomannia.com.br"
  const password = process.env.ADMIN_PASSWORD ?? "gelatto123"
  const passwordHash = await bcrypt.hash(password, 10)

  await prisma.user.upsert({
    where: { email },
    update: { role: "ADMIN" },
    create: { name: "Reinaldo", email, passwordHash, role: "ADMIN" },
  })

  for (const [index, categoria] of catalogo.entries()) {
    const category = await prisma.category.upsert({
      where: { slug: categoria.slug },
      update: { name: categoria.name, order: index },
      create: { name: categoria.name, slug: categoria.slug, order: index },
    })

    for (const [posicao, item] of categoria.itens.entries()) {
      const slug = item.name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")

      await prisma.product.upsert({
        where: { slug },
        update: {},
        create: {
          name: item.name,
          slug,
          description: item.description,
          highlight: item.highlight ?? null,
          order: posicao,
          categoryId: category.id,
        },
      })
    }
  }

  for (const [index, item] of curiosidades.entries()) {
    const existente = await prisma.curiosity.findFirst({ where: { title: item.title } })
    if (!existente) {
      await prisma.curiosity.create({ data: { ...item, order: index } })
    }
  }

  console.log("Seed concluído. Login:", email)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())