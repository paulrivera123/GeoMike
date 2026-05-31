import { IpWhoisResponse } from '../types/IpWhoisResponse';

export const fetchIpData = async (ip: string): Promise<IpWhoisResponse | null> => {
  try {
    const response = await fetch(`https://ipwho.is/${ip}`);
    const data: IpWhoisResponse = await response.json();
    
    // La API de IPWhois devuelve success: false si la IP es inválida o privada
    if (!data.success) {
      console.warn(`La API rechazó la IP ${ip}`);
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Error de red al consultar IPWhois:', error);
    return null;
  }
};