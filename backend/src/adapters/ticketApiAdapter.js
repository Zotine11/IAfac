import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

async function externalLookup(ticketNumber) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), env.externalApiTimeoutMs);
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (env.ticketAuthType === 'bearer' && env.externalApiToken) {
      headers.Authorization = `Bearer ${env.externalApiToken}`;
    }
    if (env.ticketAuthType === 'basic' && env.externalApiUser && env.externalApiPassword) {
      headers.Authorization = `Basic ${Buffer.from(`${env.externalApiUser}:${env.externalApiPassword}`).toString('base64')}`;
    }

    const url = new URL(env.externalApiBaseUrl);
    url.searchParams.set('numero', ticketNumber);

    const response = await fetch(url, { headers, signal: controller.signal });

    if (response.status === 401 || response.status === 403) {
      throw new AppError('Credenciais inválidas para API externa.', 502);
    }
    if (response.status === 404) {
      throw new AppError('Chamado não encontrado.', 404);
    }
    if (!response.ok) {
      throw new AppError('Falha ao consultar API externa.', 502);
    }

    const payload = await response.json();
    const candidate = Array.isArray(payload) ? payload[0] : payload?.data?.[0] ?? payload;

    return {
      ticketTitle: candidate?.titulo || candidate?.title || 'Sem título retornado',
      clientName: candidate?.cliente || candidate?.clientName || candidate?.nomeCliente || 'Cliente não informado',
      raw: payload,
    };
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new AppError('Timeout ao consultar API externa.', 504);
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

function mockLookup(ticketNumber) {
  const num = Number(ticketNumber);
  if (!num || num <= 0) throw new AppError('Número de chamado inválido.', 400);

  return {
    ticketTitle: `Chamado #${ticketNumber} - Ajuste de rotina`,
    clientName: num % 2 === 0 ? 'Empresa Alfa' : 'Empresa Beta',
    raw: { mock: true },
  };
}

export const ticketApiAdapter = {
  async lookup(ticketNumber) {
    if (env.ticketMode === 'mock') return mockLookup(ticketNumber);
    return externalLookup(ticketNumber);
  },
};
