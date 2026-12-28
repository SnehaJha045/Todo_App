import React, { createContext, useContext, useState, type ReactNode } from 'react';

type CalendarDateContextValue = {
  selectedCalendarDate: string | null;
  setSelectedCalendarDate: (date: string) => void;
};

const CalendarDateContext = createContext<CalendarDateContextValue | null>(null);

export function CalendarDateProvider({ children }: { children: ReactNode }) {
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string | null>(null);

  return (
    <CalendarDateContext.Provider value={{ selectedCalendarDate, setSelectedCalendarDate }}>
      {children}
    </CalendarDateContext.Provider>
  );
}

export function useCalendarDate() {
  const context = useContext(CalendarDateContext);
  if (!context) {
    throw new Error('useCalendarDate must be used inside CalendarDateProvider');
  }
  return context;
}
