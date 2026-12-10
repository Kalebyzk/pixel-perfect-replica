export const services = [
  { name: 'Lavagem + Finalização', price: 15, detail: 'Leveza, cuidado e um acabamento especial.', treatment: 'Finalização' },
  { name: 'Lavagem + Hidratação + Finalização', price: 20, detail: 'Um momento de maciez e atenção aos fios.', treatment: 'Hidratação' },
  { name: 'Lavagem + Nutrição + Finalização', price: 25, detail: 'Cuidado para valorizar a beleza dos cabelos.', treatment: 'Nutrição' },
  { name: 'Lavagem + Reconstrução + Finalização', price: 25, detail: 'Atenção especial aos fios que precisam de força.', treatment: 'Reconstrução' },
];
export const openingHours = [
  { day: 'Segunda-feira', hours: '09h às 18h' },
  { day: 'Terça-feira', hours: '09h às 18h' },
  { day: 'Quarta-feira', hours: '09h às 18h' },
  { day: 'Quinta-feira', hours: '09h às 18h' },
  { day: 'Sexta-feira', hours: '09h às 18h' },
  { day: 'Sábado', hours: 'Fechado' },
  { day: 'Domingo', hours: 'Fechado' },
];
export const initialMessage = 'Olá! Conheci a MAISSON HAIR pelo site e gostaria de informações sobre os serviços e horários disponíveis.';
export function whatsappUrl(message = initialMessage) {
  return `https://api.whatsapp.com/send/?phone=5511933251822&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
}
export function serviceWhatsappUrl(name: string) {
  return whatsappUrl(`Olá! Gostaria de agendar ${name}. Poderia me informar os horários disponíveis?`);
}
