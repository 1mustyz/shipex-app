import {useRef, useState, useMemo} from 'react';
import {FlatList, StatusBar, View} from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';

import Input from '@shipex/components/Input/Input';

import {colors} from '@shipex/constants';
import {AppText} from '@shipex/components/Text/AppText';
import Button from '@shipex/components/Buttons/Button';
import CheckBox from '@shipex/components/CheckBox/CheckBox';
import ShipmentList from './components/ShipmentList';
import Header from '@shipex/components/Header/Header';
import FilterModal from './components/FilterModal';
import {FilterIcon, ScanIcon, SearchIcon} from '@assets/svgs/Index';
import {HomeStyles} from './styles/home.styles';
import {ItemProps} from './types';

export default function Home() {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedShipments, setSelectedShipments] = useState<Set<string>>(
    new Set(),
  );

  const openBottomSheet = () => {
    bottomSheetRef.current?.snapToIndex(0);
  };

  const closeBottomSheet = () => {
    bottomSheetRef.current?.close();
  };

  const handleSearchTerm = (e: string) => {
    console.log(e);
    setSearchTerm(e);
  };

  const shipmentList: ItemProps[] = [
    {
      name: 'Shipment 1',
      shipmentNumber: '41785691423',
      status: 'Received',
      originCity: 'Cairo',
      destinationCity: 'Alexandria',
    },
    {
      name: 'Shipment 2',
      shipmentNumber: '41785691424',
      status: 'Canceled',
      originCity: 'Cairo',
      destinationCity: 'Alexandria',
    },
    {
      name: 'Shipment 3',
      shipmentNumber: '41785691425',
      status: 'Error',
      originCity: 'Giza',
      destinationCity: 'Luxor',
    },
    {
      name: 'Package A',
      shipmentNumber: '41785691426',
      status: 'Delivered',
      originCity: 'Cairo',
      destinationCity: 'Alexandria',
    },
    {
      name: 'Express Delivery',
      shipmentNumber: '41785691427',
      status: 'Pending',
      originCity: 'Alexandria',
      destinationCity: 'Aswan',
    },
    {
      name: 'Shipment 6',
      shipmentNumber: '41785691428',
      status: 'Pending',
      originCity: 'Cairo',
      destinationCity: 'Alexandria',
    },
    {
      name: 'Urgent Package',
      shipmentNumber: '41785691429',
      status: 'Pending',
      originCity: 'Mansoura',
      destinationCity: 'Port Said',
    },
    {
      name: 'Shipment 8',
      shipmentNumber: '41785691430',
      status: 'Pending',
      originCity: 'Cairo',
      destinationCity: 'Alexandria',
    },
  ];

  const filteredShipments = useMemo(() => {
    if (!searchTerm.trim()) {
      return shipmentList;
    }

    const searchLower = searchTerm.toLowerCase();

    return shipmentList.filter(shipment => {
      return (
        shipment.name.toLowerCase().includes(searchLower) ||
        shipment.shipmentNumber.toLowerCase().includes(searchLower) ||
        shipment.status.toLowerCase().includes(searchLower) ||
        shipment.originCity.toLowerCase().includes(searchLower) ||
        shipment.destinationCity.toLowerCase().includes(searchLower)
      );
    });
  }, [searchTerm, shipmentList]);

  const isAllSelected = useMemo(() => {
    if (filteredShipments.length === 0) return false;
    return filteredShipments.every(shipment =>
      selectedShipments.has(shipment.shipmentNumber),
    );
  }, [selectedShipments, filteredShipments]);

  const isIndeterminate = useMemo(() => {
    const selectedCount = filteredShipments.filter(shipment =>
      selectedShipments.has(shipment.shipmentNumber),
    ).length;
    return selectedCount > 0 && selectedCount < filteredShipments.length;
  }, [selectedShipments, filteredShipments]);

  const toggleShipmentSelection = (shipmentNumber: string) => {
    setSelectedShipments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(shipmentNumber)) {
        newSet.delete(shipmentNumber);
      } else {
        newSet.add(shipmentNumber);
      }
      return newSet;
    });
  };

  const toggleMarkAll = () => {
    setSelectedShipments(prev => {
      const newSet = new Set(prev);

      if (isAllSelected) {
        filteredShipments.forEach(shipment => {
          newSet.delete(shipment.shipmentNumber);
        });
      } else {
        filteredShipments.forEach(shipment => {
          newSet.add(shipment.shipmentNumber);
        });
      }

      return newSet;
    });
  };

  return (
    <View className="flex-1 bg-white px-5">
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.white}
        translucent
      />
      <Header />
      <View className="mt-5">
        <AppText className="text-lightGray">Hello,</AppText>
        <AppText className="text-black text-[35px] font-bold">
          Ibrahim Shaker
        </AppText>
      </View>
      <Input
        value={searchTerm}
        onChangeText={handleSearchTerm}
        icon={<SearchIcon color={colors.gray} />}
        placeholder="Search by name, number, status, or city"
      />
      <View className="flex-row items-center justify-between my-5">
        <Button
          style={HomeStyles.button}
          onPress={openBottomSheet}
          backgroundColor={colors.inputBg}
          IconLeft={<FilterIcon color={colors.iconColor} />}
          className="w-[45%] h-11"
          fontColor={colors.iconColor}
          label="Filters"
        />
        <Button
          style={HomeStyles.button}
          IconLeft={<ScanIcon color={colors.white} />}
          className="w-[45%] h-11"
          label="Add Scan"
        />
      </View>

      <View className="flex-row items-center justify-between mb-2.5">
        <View className="flex-row items-center gap-2">
          <AppText className="text-[22px] font-bold text-black">
            Shipments
          </AppText>
          {searchTerm.trim() && (
            <AppText className="text-sm text-gray-500">
              ({filteredShipments.length} found)
            </AppText>
          )}
        </View>

        <View className="flex-row items-center gap-1.5">
          <CheckBox isChecked={isAllSelected} onCheck={toggleMarkAll} />
          <AppText>
            Mark All{' '}
            {selectedShipments.size > 0 && `(${selectedShipments.size})`}
          </AppText>
        </View>
      </View>

      {filteredShipments.length === 0 && searchTerm.trim() ? (
        <View className="flex-1 justify-center items-center">
          <AppText className="text-gray-500 text-center">
            No shipments found for "{searchTerm}"
          </AppText>
          <AppText className="text-gray-400 text-center mt-2">
            Try searching with different keywords
          </AppText>
        </View>
      ) : (
        <FlatList
          data={filteredShipments}
          renderItem={({item}) => (
            <ShipmentList
              {...item}
              isSelected={selectedShipments.has(item.shipmentNumber)}
              onToggleSelection={() =>
                toggleShipmentSelection(item.shipmentNumber)
              }
            />
          )}
          keyExtractor={(item, index) => `${item.shipmentNumber}-${index}`}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FilterModal
        //@ts-ignore
        bottomSheetRef={bottomSheetRef}
        closeBottomSheet={closeBottomSheet}
      />
    </View>
  );
}
