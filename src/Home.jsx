import { View, Text, Image, StyleSheet } from "react-native";

const Home = () => {
  return (
    <View style={style.container}>
      <Image
        source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHkz-CtfvMGgRgdHNQsxEMfsV37rycmXyYn4jbyBlVnEZZ-edxrgDlTl1Rbfo6teEkc2zsRuzlDUSc71RWUp5JtoegBcvnZPuUMwRmkDw&s=10" }}
        style={{ width: 200, height: 200 }}
      />
      <Text style={style.textStyle} >Certified Virat Paglu</Text>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor : "#4d98fb"
  },

  textStyle: {
    backgroundColor: "white",
    color:"black",
    marginTop: 20,
    fontSize: 30 
  },
});

export default Home;