import { createTheme } from '@vanilla-extract/css';
import { color } from 'folds';

export const silverTheme = createTheme(color, {
  Background: {
    Container: '#E7EEEC',
    ContainerHover: '#DCE6E3',
    ContainerActive: '#D0DDD9',
    ContainerLine: '#C3D2CD',
    OnContainer: '#0B1F1C',
  },

  Surface: {
    Container: '#F7FBFA',
    ContainerHover: '#EAF3F0',
    ContainerActive: '#DCEAE6',
    ContainerLine: '#C9D9D4',
    OnContainer: '#0B1F1C',
  },

  SurfaceVariant: {
    Container: '#E7EEEC',
    ContainerHover: '#DCE6E3',
    ContainerActive: '#D0DDD9',
    ContainerLine: '#C3D2CD',
    OnContainer: '#0B1F1C',
  },

  Primary: {
    Main: '#0F766E',
    MainHover: '#0D6A63',
    MainActive: '#0C635C',
    MainLine: '#0B5C56',
    OnMain: '#FFFFFF',
    Container: '#CCFBF1',
    ContainerHover: '#B6F3E8',
    ContainerActive: '#99E6D8',
    ContainerLine: '#7DDAC8',
    OnContainer: '#115E59',
  },

  Secondary: {
    Main: '#134E4A',
    MainHover: '#115751',
    MainActive: '#0F4F4A',
    MainLine: '#0E4843',
    OnMain: '#F0FDFA',
    Container: '#D1E7E3',
    ContainerHover: '#C2DDD8',
    ContainerActive: '#B3D3CD',
    ContainerLine: '#A4C9C2',
    OnContainer: '#0B2E2B',
  },

  Success: {
    Main: '#047857',
    MainHover: '#036C4E',
    MainActive: '#036549',
    MainLine: '#025E44',
    OnMain: '#FFFFFF',
    Container: '#D1FAE5',
    ContainerHover: '#BBF4D6',
    ContainerActive: '#A4EDC6',
    ContainerLine: '#8DE6B6',
    OnContainer: '#065F46',
  },

  Warning: {
    Main: '#B45309',
    MainHover: '#A34B08',
    MainActive: '#9A4608',
    MainLine: '#904207',
    OnMain: '#FFFFFF',
    Container: '#FFEDD5',
    ContainerHover: '#FED7AA',
    ContainerActive: '#FDBA74',
    ContainerLine: '#FB923C',
    OnContainer: '#9A3412',
  },

  Critical: {
    Main: '#BE123C',
    MainHover: '#AB1036',
    MainActive: '#A10F33',
    MainLine: '#970E30',
    OnMain: '#FFFFFF',
    Container: '#FFE4E6',
    ContainerHover: '#FECDD3',
    ContainerActive: '#FDA4AF',
    ContainerLine: '#FB7185',
    OnContainer: '#9F1239',
  },

  Other: {
    FocusRing: 'rgba(15, 118, 110, 0.45)',
    Shadow: 'rgba(15, 40, 36, 0.16)',
    Overlay: 'rgba(11, 31, 28, 0.48)',
  },
});

const darkThemeData = {
  Background: {
    Container: '#0B1413',
    ContainerHover: '#12201E',
    ContainerActive: '#1A2B28',
    ContainerLine: '#243834',
    OnContainer: '#E7F6F3',
  },

  Surface: {
    Container: '#12201E',
    ContainerHover: '#1A2B28',
    ContainerActive: '#243834',
    ContainerLine: '#2E4641',
    OnContainer: '#E7F6F3',
  },

  SurfaceVariant: {
    Container: '#1A2B28',
    ContainerHover: '#243834',
    ContainerActive: '#2E4641',
    ContainerLine: '#38544E',
    OnContainer: '#E7F6F3',
  },

  Primary: {
    Main: '#5EEAD4',
    MainHover: '#4FDFC8',
    MainActive: '#45D8C1',
    MainLine: '#3BD1BA',
    OnMain: '#042F2A',
    Container: '#134E4A',
    ContainerHover: '#165E59',
    ContainerActive: '#1A6E68',
    ContainerLine: '#1D7E77',
    OnContainer: '#CCFBF1',
  },

  Secondary: {
    Main: '#F0FDFA',
    MainHover: '#D7F5EF',
    MainActive: '#C5EEE6',
    MainLine: '#B2E6DC',
    OnMain: '#0B1413',
    Container: '#243834',
    ContainerHover: '#2E4641',
    ContainerActive: '#38544E',
    ContainerLine: '#42625B',
    OnContainer: '#E7F6F3',
  },

  Success: {
    Main: '#6EE7B7',
    MainHover: '#5CDEA9',
    MainActive: '#52D8A1',
    MainLine: '#48D299',
    OnMain: '#064E3B',
    Container: '#065F46',
    ContainerHover: '#047857',
    ContainerActive: '#059669',
    ContainerLine: '#10B981',
    OnContainer: '#D1FAE5',
  },

  Warning: {
    Main: '#FDBA74',
    MainHover: '#FBB060',
    MainActive: '#FAA84F',
    MainLine: '#F99F3E',
    OnMain: '#431407',
    Container: '#7C2D12',
    ContainerHover: '#9A3412',
    ContainerActive: '#C2410C',
    ContainerLine: '#EA580C',
    OnContainer: '#FFEDD5',
  },

  Critical: {
    Main: '#FDA4AF',
    MainHover: '#FB8B9A',
    MainActive: '#F97A8C',
    MainLine: '#F7697E',
    OnMain: '#4C0519',
    Container: '#9F1239',
    ContainerHover: '#BE123C',
    ContainerActive: '#E11D48',
    ContainerLine: '#F43F5E',
    OnContainer: '#FFE4E6',
  },

  Other: {
    FocusRing: 'rgba(94, 234, 212, 0.5)',
    Shadow: 'rgba(0, 0, 0, 0.72)',
    Overlay: 'rgba(0, 0, 0, 0.62)',
  },
};

export const darkTheme = createTheme(color, darkThemeData);

export const butterTheme = createTheme(color, {
  ...darkThemeData,
  Background: {
    Container: '#16140F',
    ContainerHover: '#221F18',
    ContainerActive: '#2E2A21',
    ContainerLine: '#3A352A',
    OnContainer: '#FFF8E7',
  },

  Surface: {
    Container: '#221F18',
    ContainerHover: '#2E2A21',
    ContainerActive: '#3A352A',
    ContainerLine: '#464033',
    OnContainer: '#FFF8E7',
  },

  SurfaceVariant: {
    Container: '#2E2A21',
    ContainerHover: '#3A352A',
    ContainerActive: '#464033',
    ContainerLine: '#524B3C',
    OnContainer: '#FFF8E7',
  },

  Secondary: {
    Main: '#FFF8E7',
    MainHover: '#E8E1D0',
    MainActive: '#DBD4C3',
    MainLine: '#CEC7B6',
    OnMain: '#16140F',
    Container: '#3A352A',
    ContainerHover: '#464033',
    ContainerActive: '#524B3C',
    ContainerLine: '#5E5645',
    OnContainer: '#F5EDDA',
  },
});
