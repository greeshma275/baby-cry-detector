import * as React from 'react';
import { ViewProps } from 'react-native';

declare module 'react-native-paper' {
  interface PaperProviderProps {
    children: React.ReactNode;
    theme?: any;
  }
  
  export const PaperProvider: React.ComponentType<PaperProviderProps>;
  
  interface ButtonProps extends ViewProps {
    mode?: 'text' | 'outlined' | 'contained';
    onPress?: () => void;
    style?: any;
    labelStyle?: any;
    icon?: string;
    children?: React.ReactNode;
  }
  
  export const Button: React.ComponentType<ButtonProps>;
  
  interface CardProps extends ViewProps {
    children: React.ReactNode;
    style?: any;
  }
  
  export const Card: React.ComponentType<CardProps> & {
    Content: React.ComponentType<{ children: React.ReactNode }>;
  };
  
  interface TitleProps {
    children: React.ReactNode;
  }
  
  export const Title: React.ComponentType<TitleProps>;
  
  interface ParagraphProps {
    children: React.ReactNode;
  }
  
  export const Paragraph: React.ComponentType<ParagraphProps>;
}
