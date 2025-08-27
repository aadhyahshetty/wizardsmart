import { createContext, useContext, useState } from 'react';

const HouseContext = createContext<any>(null);

export function HouseProvider({ children }:any) {
  const [house, setHouse] = useState<string|null>(null);
  return <HouseContext.Provider value={{ house, setHouse }}>{children}</HouseContext.Provider>;
}

export function useHouse() {
  return useContext(HouseContext);
}
