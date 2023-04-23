// import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, FlatList, StyleSheet, ScrollView, Image ,Modal } from 'react-native';
// import InterestsData from '../util/types.json';
// // import AppButton from '../components/AppButton';
// import AppModal from '../components/AppModal';
// import { Button } from 'react-native-paper';

// import PaperButton from '../components/PaperComponents/Button'

// const InterestsPage = () => {
//     const [interests, setInterests] = useState([]);
//     const [modalVisible, setModalVisible] = useState(false);
//     const [subs, setSubs] = useState();
//     const handlePressModal = (type) =>{
//         const sub = InterestsData.filter(t => t.type == type)
//         console.log(type)
//         setSubs(sub[0].subTypes)
//         if(sub[0].subTypes.length > 0){
//             setModalVisible(true)
//         }
//     }

//     useEffect(() => {
//       setInterests(InterestsData);
//     }, []);
  
//     return (
//       <View>
//         <View >
//             {/* <Modal
//                 animationType="slide"
//                 transparent={true}
//                 visible={modalVisible}
//                 onRequestClose={() => {
//                 Alert.alert('Modal has been closed.');
//                 setModalVisible(!modalVisible);
//                 }}>
//                 <View style={styles.centeredView}>
//                 <View style={styles.modalView}>
//                     {subs && subs.map(t => (
//                         <View>
//                             <Text>{t}</Text>
//                         </View>
//                     ))}
//                     <Pressable
//                         style={[styles.button, styles.buttonClose]}
//                         onPress={() => setModalVisible(!modalVisible)}>
//                     <Text style={styles.textStyle}>Hide Modal</Text>
//                     </Pressable>
//                 </View>
//                 </View>
//             </Modal> */}
//             {/* <AppModal
//       <View style={{ flex: 1, padding: 20 }}>
//         <View style={{justifyContent: 'center', alignItems: 'center',}}>

//             <AppModal
//                 handleClose={() => setModalVisible(!modalVisible)}
//                 animation='slide'
//                 transparent={true}
//                 visibility={modalVisible}
//             >
//             <View style={styles.centeredView}>
//                 <View style={styles.modalView}>
//                     {subs && subs.map(t => (
//                         <View>
//                             <Text>{t}</Text>
//                         </View>
//                     ))}
//                     <Pressable
//                         style={[styles.button, styles.buttonClose]}
//                         onPress={() => setModalVisible(!modalVisible)}>
//                     <Text style={styles.textStyle}>Hide Modal</Text>
//                     </Pressable>
//                 </View>
//                 </View>
//             </AppModal> */}
//         </View>
//         <FlatList
//           data={interests}
//           numColumns={3}
//           renderItem={({ item }) => (
//             <View style={{ flex: 1, padding: 10 }}>
//               {/* <AppButton title={item.type} onPress={() => handlePressModal(item.type)} style={styles.button}/> */}
//               {/* <Button mode={"elevated"} compact={true} onPress={() => handlePressModal(item.type)}>
//                 <Button mode={"elevated"} compact={true} onPress={() => handlePressModal(item.type)}>
//                 {item.type}
//               </Button> */}
//               <PaperButton title={item.type} onPress={() => handlePressModal(item.type)}/>
//             </View>
//           )}
//           keyExtractor={(item) => item.type}
//         />
//       </View>
//     );
//   };

//   const styles = StyleSheet.create({
//     button:{
//         fontSize: 5
//     },
//     centeredView: {
//         flex: 1,
//         justifyContent: 'center',
//         // alignItems: 'center',
//         marginTop: 22,
//       },
//       modalView: {
//         margin: 20,
//         backgroundColor: 'white',
//         borderRadius: 20,
//         padding: 35,
//         alignItems: 'center',
//         shadowColor: '#000',
//         shadowOffset: {
//           width: 0,
//           height: 2,
//         },
//         shadowOpacity: 0.25,
//         shadowRadius: 4,
//         elevation: 5,
//       },button: {
//         borderRadius: 20,
//         padding: 10,
//         elevation: 2,
//       },
//       buttonOpen: {
//         backgroundColor: '#F194FF',
//       },
//       buttonClose: {
//         backgroundColor: '#2196F3',
//       },
//       textStyle: {
//         color: 'white',
//         fontWeight: 'bold',
//         textAlign: 'center',
//       },
//       modalText: {
//         marginBottom: 15,
//         textAlign: 'center',
//       },
//   })
  
//   export default InterestsPage;




import {Card} from 'react-native-paper';
import Screen from '../components/Screen';
const INGREDIENTS = [
  {name: 'Banana', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Apple', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Orange', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Banana', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Apple', image: 'https://picsum.photos/seed/picsum/200/300'},

  {name: 'Orange', image: 'https://picsum.photos/seed/picsum/200/300'},
    {name: 'Banana', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Apple', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Orange', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Banana', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Apple', image: 'https://picsum.photos/seed/picsum/200/300'},
  {name: 'Orange', image: 'https://picsum.photos/seed/picsum/200/300'},
  
];
export default function Test() {
  const ingredientnsViews = data => {
    return (
      <View style={styles.gridIngredients}>
        <Image
          style={styles.ingredientImage}
          resizeMode="contain"
          source={data.image}
        />
        <Text style={styles.ingredientsText}>{data.name}</Text>
      </View>
    );
  };
  return (
    <Screen style={{flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    width: "100%"}}>
      <View style={styles.container}>
          <ScrollView>
            <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
              {INGREDIENTS.map((value, index) => {
                return (
                  <View style={styles.gridIngredients}>
                    <Text>{value.name}</Text>
                  </View>
                )
              })}
            </View>
          </ScrollView>
        </View>
    </Screen>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  ingredientsText: {
    //fontFamily: AppFonts.Primary.Sans.Regular,
    fontStyle: 'normal',
    fontWeight: '400',
    alignSelf: 'center',
    fontSize: 12,
    color: 'black',
  },

  gridIngredients: {
    marginTop: 12,
    width: '22%',
    flexDirection: 'row',
    justifyContent: 'center',
    paddingStart: 16,
    paddingEnd: 16,
    paddingTop: 8,
    marginRight: 10,
    paddingBottom: 8,
    borderRadius: 8,
  },

  ingredientImage: {
    width: 15,
    alignSelf: 'center',
    height: 15,
  },
});