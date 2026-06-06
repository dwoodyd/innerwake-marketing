import { createContext, useContext, useState, type ReactNode } from "react";

interface WaitlistContextValue {
  open: boolean;
  openWaitlist: () => void;
  closeWaitlist: () => void;
}

const WaitlistContext = createContext<WaitlistContextValue>({
  open: false,
  openWaitlist: () => {},
  closeWaitlist: () => {},
});

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <WaitlistContext.Provider
      value={{
        open,
        openWaitlist: () => setOpen(true),
        closeWaitlist: () => setOpen(false),
      }}
    >
      {children}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  return useContext(WaitlistContext);
}
