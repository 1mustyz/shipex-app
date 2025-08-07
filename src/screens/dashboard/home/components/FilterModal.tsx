import React, {useState} from 'react';
import {StatusBar, TouchableOpacity, View} from 'react-native';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import {FilterModalProps} from '../types';

import {AppText} from '@shipex/components/Text/AppText';

const filterList = [
  'received',
  'putaway',
  'delivered',
  'canceled',
  'rejected',
  'lost',
  'on hold',
];

export default function FilterModal({
  bottomSheetRef,
  closeBottomSheet,
}: FilterModalProps) {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const handleFiltersApply = (filters: string[]) => {
    setSelectedFilters(filters);
    console.log('Applied filters:', filters);
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev: string[]) => {
      if (prev.includes(filter)) {
        return prev.filter(item => item !== filter);
      } else {
        return [...prev, filter];
      }
    });
  };

  const clearAllFilters = () => {
    setSelectedFilters([]);
  };

  const handleDone = () => {
    handleFiltersApply(selectedFilters);
    closeBottomSheet();
  };

  const handleCancel = () => {
    closeBottomSheet();
  };

  return (
    <BottomSheet
      backdropComponent={props => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
          opacity={0.15}
          pressBehavior="close"
        />
      )}
      handleIndicatorStyle={{display: 'none'}}
      enablePanDownToClose
      handleStyle={{backgroundColor: 'transparent'}}
      snapPoints={['100%']}
      index={-1}
      //@ts-ignore
      ref={bottomSheetRef}>
      <StatusBar backgroundColor="transparent" translucent />
      <BottomSheetView className="pb-20 h-[316px] bg-white">
        <View
          testID="login-bottom-sheet"
          className={`bg-white rounded-t-3xl w-full}`}>
          <View className="h-1.5 w-9 bg-gray mx-auto mb-[10px] rounded-sm" />

          <View className="flex-row justify-between items-center border-b border-[#EAE7F2] pb-5 px-5">
            <TouchableOpacity onPress={handleCancel}>
              <AppText className={`text-primary text-base`}>Cancel</AppText>
            </TouchableOpacity>
            <View className="items-center">
              <AppText>Filters</AppText>
              {selectedFilters.length > 0 && (
                <AppText className="text-xs text-blue-600">
                  {selectedFilters.length} selected
                </AppText>
              )}
            </View>
            <TouchableOpacity onPress={handleDone}>
              <AppText className={`text-primary text-base font-medium`}>
                Done
              </AppText>
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-between items-center mt-2.5 mb-1 mx-5">
            <AppText className={`font-light text-sm text-[#58536E]`}>
              SHIPMENT STATUS
            </AppText>
            {selectedFilters.length > 0 && (
              <TouchableOpacity onPress={clearAllFilters}>
                <AppText className="text-red-500 text-sm">Clear All</AppText>
              </TouchableOpacity>
            )}
          </View>

          <View className="flex-1 flex-row flex-wrap gap-4 my-2.5 ml-5">
            {filterList.map((item, index) => {
              const isSelected = selectedFilters.includes(item);

              return (
                <TouchableOpacity
                  key={index}
                  onPress={() => toggleFilter(item)}
                  className={`h-[40px] w-[98px] bg-[#ececec] rounded-xl border-2 flex-row justify-center items-center ${
                    isSelected ? 'border-blue-500' : 'border-[#EAE7F2] '
                  }`}
                  activeOpacity={0.7}>
                  <AppText
                    className={`text-base capitalize ${
                      isSelected
                        ? 'text-blue-700 font-medium'
                        : 'text-[#4f4f4f]'
                    }`}>
                    {item}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
}
