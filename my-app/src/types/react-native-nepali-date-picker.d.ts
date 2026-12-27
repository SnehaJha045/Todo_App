declare module 'react-native-nepali-date-picker' {
  import type { ComponentType } from 'react';

  type NepaliDatePickerProps = {
    onChange?: (value: unknown) => void;
    onCancel?: (value: unknown) => void;
  };

  const NepaliDatePicker: ComponentType<NepaliDatePickerProps>;
  export default NepaliDatePicker;
}
