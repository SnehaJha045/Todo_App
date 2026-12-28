declare module 'react-native-nepali-date-picker' {
  import type { ComponentType } from 'react';

  type NepaliDatePickerProps = {
    value?: Date;
    dateType?: 'B.S' | 'A.D';
    taskCounts?: Record<string, number>;
    onChange?: (value: unknown) => void;
  };

  const NepaliDatePicker: ComponentType<NepaliDatePickerProps>;
  export default NepaliDatePicker;
}
