import BottomSheet from '@gorhom/bottom-sheet';

export interface ItemProps {
  isSelected?: boolean;
  name: string;
  shipmentNumber: string;
  status: string;
  originCity: string;
  destinationCity: string;
  onToggleSelection?: () => void;
}

export type FilterModalProps = {
  closeBottomSheet: () => void;
  bottomSheetRef: BottomSheet;
};
