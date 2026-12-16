import { createContext, useContext, useState, type ReactNode } from 'react';
import locationsJson from '../data/common/locations.json';
import type { ConsultTarget, LocationCity, LocationsData } from '../types/common';

const locationsData = locationsJson as LocationsData;

interface AppContextValue {
  city: LocationCity;
  setCityById: (id: string) => void;
  cities: LocationCity[];
  locationModalOpen: boolean;
  openLocationModal: () => void;
  closeLocationModal: () => void;
  consultTarget: ConsultTarget | null;
  openConsultModal: (target: ConsultTarget) => void;
  closeConsultModal: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const defaultCity =
    locationsData.cities.find((c) => c.name === locationsData.defaultCity) ??
    locationsData.cities[0];

  const [city, setCity] = useState<LocationCity>(defaultCity);
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [consultTarget, setConsultTarget] = useState<ConsultTarget | null>(null);

  const setCityById = (id: string) => {
    const found = locationsData.cities.find((c) => c.id === id);
    if (found) setCity(found);
  };

  return (
    <AppContext.Provider
      value={{
        city,
        setCityById,
        cities: locationsData.cities,
        locationModalOpen,
        openLocationModal: () => setLocationModalOpen(true),
        closeLocationModal: () => setLocationModalOpen(false),
        consultTarget,
        openConsultModal: (target) => setConsultTarget(target),
        closeConsultModal: () => setConsultTarget(null),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}
