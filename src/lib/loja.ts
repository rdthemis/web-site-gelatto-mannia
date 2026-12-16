export const LOJA = {
  whatsapp: "5544998264006",
  telefone: "(44) 99826-4006",
  endereco: "Rua Caraíba, 126, Centro",
  cidade: "Corumbataí do Sul - PR",
  horario: "Seg a Dom, 11h às 22h",
  email: "contato@gelattomannia.com.br",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
}

export const whatsappUrl = (texto?: string) =>
  `https://wa.me/${LOJA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`

export const mapaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${LOJA.endereco}, ${LOJA.cidade}`
)}`
