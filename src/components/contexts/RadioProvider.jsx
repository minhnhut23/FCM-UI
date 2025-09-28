import { RadioContext } from "./RadioContext";

//fast refresh
export default function RadioProvider({ value, onChange, children }) {
  return (
    <RadioContext.Provider value={{ value, onChange }}>
      {children}
    </RadioContext.Provider>
  );
}
