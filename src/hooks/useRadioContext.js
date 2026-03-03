import { useContext } from 'react';
import { RadioContext } from '../components/contexts/RadioContext';

export const useRadioContext = () => {
  const radioValue = useContext(RadioContext);
  if (radioValue === undefined) {
    return { value: {}, onChange: {} };
  }
  return radioValue;
};
