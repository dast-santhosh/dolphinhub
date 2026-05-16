export const generateTicketId = () => {
  return 'DH-' + Math.floor(100000 + Math.random() * 900000);
};
