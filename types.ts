
export interface PopupData {
  id: string;
  title: string;
  message: string;
  type: 'warning' | 'danger' | 'info';
  x: number;
  y: number;
}

export enum AppState {
  PRANK = 'PRANK',
  DISCLAIMER = 'DISCLAIMER'
}
