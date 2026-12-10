import { describe, expect, it } from 'vitest';
import { services, openingHours, initialMessage, whatsappUrl, serviceWhatsappUrl } from '@/lib/maisson';
describe('Informações oficiais MAISSON HAIR', () => {
  it('mantém Lavagem + Finalização a R$ 15,00', () => { expect(services.find(s => s.name === 'Lavagem + Finalização')?.price).toBe(15); });
  it('mantém Lavagem + Hidratação + Finalização a R$ 20,00', () => { expect(services.find(s => s.name === 'Lavagem + Hidratação + Finalização')?.price).toBe(20); });
  it('mantém Lavagem + Nutrição + Finalização a R$ 25,00', () => { expect(services.find(s => s.name === 'Lavagem + Nutrição + Finalização')?.price).toBe(25); });
  it('mantém Lavagem + Reconstrução + Finalização a R$ 25,00', () => { expect(services.find(s => s.name === 'Lavagem + Reconstrução + Finalização')?.price).toBe(25); });
  it('não oferece serviços adicionais', () => { expect(services).toHaveLength(4); });
  it.each(['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'])('%s atende das 09h às 18h', day => { expect(openingHours.find(h => h.day === day)?.hours).toBe('09h às 18h'); });
  it.each(['Sábado', 'Domingo'])('%s é fechado', day => { expect(openingHours.find(h => h.day === day)?.hours).toBe('Fechado'); });
  it('usa o redirecionamento oficial do WhatsApp com o número correto', () => { const url = new URL(whatsappUrl()); expect(url.hostname).toBe('api.whatsapp.com'); expect(url.pathname).toBe('/send/'); expect(url.searchParams.get('phone')).toBe('5511933251822'); expect(url.searchParams.get('type')).toBe('phone_number'); expect(url.searchParams.get('app_absent')).toBe('0'); });
  it('preenche a mensagem padrão no link de redirecionamento', () => { expect(new URL(whatsappUrl()).searchParams.get('text')).toBe(initialMessage); });
  it.each(services)('inclui o serviço $name na mensagem', service => { expect(new URL(serviceWhatsappUrl(service.name)).searchParams.get('text')).toBe(`Olá! Gostaria de agendar ${service.name}. Poderia me informar os horários disponíveis?`); });
});
