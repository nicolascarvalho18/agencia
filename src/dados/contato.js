// Seus dados de contato. Troque aqui e o site todo atualiza.
export const CONTATO = {
  telefone: '(13) 99203-1075', // com DDD; o WhatsApp usa este mesmo número
  instagram: 'vemproima',      // sem o @
  email: 'vemproima@outlook.com'
}

export const MENSAGEM_PADRAO = 'Olá! Vim pelo site da Ímã e quero conversar sobre um projeto de marketing, design ou tecnologia.'

export const WHATSAPP = '55' + CONTATO.telefone.replace(/\D/g, '')

export function linkWhats(texto = MENSAGEM_PADRAO) {
  return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto)
}

export const linkInstagram = 'https://instagram.com/' + CONTATO.instagram
export const linkTelefone = 'tel:+' + WHATSAPP
export const linkEmail = 'mailto:' + CONTATO.email
