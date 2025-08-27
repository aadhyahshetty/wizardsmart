import Portal from './components/Portal';
import { HouseProvider, useHouse } from './context/HouseContext';
import StoreShell from './StoreShell';

function Main() {
  const { house } = useHouse();
  if (!house) return <Portal />;
  return <StoreShell />;
}

export default function App() {
  return (
    <HouseProvider>
      <Main />
    </HouseProvider>
  );
}
