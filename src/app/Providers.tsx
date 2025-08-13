"use client";

import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { persistor, store } from "../../redux";
import { ReactNode, useEffect, useState } from "react";

interface ProvidersProps {
  children: ReactNode;
}

const Providers = ({ children }: ProvidersProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // Ensures we only render PersistGate after hydration
  }, []);

  return (
    <Provider store={store}>
      {/* Prevents mismatch by rendering PersistGate only after mounting */}
      {mounted ? (
        <PersistGate loading={null} persistor={persistor}>
          {children}
        </PersistGate>
      ) : (
        <div suppressHydrationWarning>{children}</div>
      )}
    </Provider>
  );
};

export default Providers;
