import { StyleSheet, Text, View, TouchableOpacity, TextInput, FlatList } from 'react-native'
import { React, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Modal } from 'react-native'

import categories2 from './categories2.json'

const BottomSheet = () => {

  const [visible, setVisible] = useState(false); //used to open and close the bottom sheet
  const [selected, setSelected] = useState(''); // used to show data on the main screen
  const [isOtherSelected, setIsOtherSelected] = useState(false);


  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <View style={{
        borderWidth: 1,
        borderColor: 'black',
      }}>
        {!isOtherSelected ? (
          <TouchableOpacity onPress={() => setVisible(true)}>
            <TextInput
              placeholder='Select Categorie'
              value={selected}
              editable={false}
            />

          </TouchableOpacity>
        ) : (
          <TextInput
            placeholder='Enter your category'
            value={selected}
            onChangeText={setSelected}
            editable={true}
            autoFocus={true}
          />
        )}



        <Modal transparent visible={visible} animationType='slide'>
          <View style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'flex-end'
          }}>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => setVisible(false)}
            />
            <View style={{
              backgroundColor: 'white',
              height: ('40%')
            }}>
              <FlatList
                data={categories2.categories}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    onPress={() => {
                      setSelected(item.name)

                      if (item.name === 'Other') {
                        setIsOtherSelected(true);
                        setSelected('');
                      } else {
                        setIsOtherSelected(false);
                        setSelected(item.name)
                      }

                      setVisible(false);
                    }}
                  >
                    <Text>{item.name}</Text>
                  </TouchableOpacity>
                )}
              />

            </View>
          </View>
        </Modal>
      </View>
    </View>
  )
}

export default BottomSheet;
const styles = StyleSheet.create({})