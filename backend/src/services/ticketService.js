import { ticketApiAdapter } from '../adapters/ticketApiAdapter.js';

export const ticketService = {
  async lookup(ticketNumber) {
    return ticketApiAdapter.lookup(ticketNumber);
  },
};
