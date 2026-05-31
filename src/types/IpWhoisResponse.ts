export interface IpWhoisResponse {
  success: boolean;
  ip: string;
  country: string;
  region: string;
  city: string;
  latitude: number;
  longitude: number;
  connection: {
    isp: string;
  };
}