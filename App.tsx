import React, { createContext, useContext, useState, ReactNode } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Orphanage, DonationRecord, DonationType } from './types';
import { Layout } from './components/Layout';
import HomePage from './pages/HomePage';
import LocationPage from './pages/LocationPage';
import ListingPage from './pages/ListingPage';
import DetailPage from './pages/DetailPage';
import DonationPage from './pages/DonationPage';
import ImpactPage from './pages/ImpactPage';
import ContactPage from './pages/ContactPage';

// --- Context Setup ---
interface AppContextType {
  locationQuery: string;
  setLocationQuery: (loc: string) => void;
  orphanages: Orphanage[];
  setOrphanages: (list: Orphanage[]) => void;
  donations: DonationRecord[];
  addDonation: (donation: DonationRecord) => void;
  selectedOrphanage: Orphanage | null;
  setSelectedOrphanage: (o: Orphanage | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
};

const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [locationQuery, setLocationQuery] = useState('');
  const [orphanages, setOrphanages] = useState<Orphanage[]>([]);
  const [selectedOrphanage, setSelectedOrphanage] = useState<Orphanage | null>(null);
  const [donations, setDonations] = useState<DonationRecord[]>([
    {
      id: 'd1',
      orphanageId: '1',
      orphanageName: 'Sunshine Haven',
      donorName: 'Anonymous',
      type: DonationType.FOOD,
      amountOrDescription: '50kg Rice Bags',
      date: new Date().toISOString()
    }
  ]);

  const addDonation = (donation: DonationRecord) => {
    setDonations(prev => [donation, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      locationQuery,
      setLocationQuery,
      orphanages,
      setOrphanages,
      donations,
      addDonation,
      selectedOrphanage,
      setSelectedOrphanage
    }}>
      {children}
    </AppContext.Provider>
  );
};

// --- Main App ---
const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/find" element={<LocationPage />} />
            <Route path="/list" element={<ListingPage />} />
            <Route path="/detail/:id" element={<DetailPage />} />
            <Route path="/donate/:id" element={<DonationPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
};

export default App;