// TypeScript declarations for missing modules
declare module '@react-native-community/datetimepicker' {
  import { Component } from 'react';
  import { ViewStyle } from 'react-native';

  export interface DateTimePickerEvent {
    type: 'set' | 'dismissed';
    nativeEvent: {
      timestamp: number;
      utcOffset: number;
    };
  }

  export interface DateTimePickerProps {
    value: Date;
    mode?: 'date' | 'time' | 'datetime' | 'countdown';
    display?: 'default' | 'spinner' | 'calendar' | 'clock' | 'compact';
    onChange: (event: DateTimePickerEvent, date?: Date) => void;
    minimumDate?: Date;
    maximumDate?: Date;
    timeZoneOffsetInMinutes?: number;
    textColor?: string;
    accentColor?: string;
    style?: ViewStyle;
    disabled?: boolean;
    is24Hour?: boolean;
    neutralButtonLabel?: string;
    positiveButtonLabel?: string;
    negativeButtonLabel?: string;
    positiveButton?: {
      label?: string;
      textColor?: string;
    };
    negativeButton?: {
      label?: string;
      textColor?: string;
    };
    neutralButton?: {
      label?: string;
      textColor?: string;
    };
  }

  export default class DateTimePicker extends Component<DateTimePickerProps> {}
}