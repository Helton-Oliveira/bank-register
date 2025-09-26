import Slider from "@react-native-community/slider";
import { Picker } from "@react-native-picker/picker";
import { Component } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  Switch,
  Image,
  TouchableOpacity,
  Text,
} from "react-native";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      age: 0,
      genders: [
        { letter: "Masculino", value: "Masculino" },
        { letter: "Feminino", value: "Feminino" },
      ],
      gender: "Masculino",
      limit: 0,
      isStudant: false,
      img: "",
    };

    this.register = this.register.bind(this);
  }

  register() {
    if (
      this.state.name === "" ||
      this.state.age === 0 ||
      this.state.gender === "" ||
      this.state.limit === 0
    ) {
      alert("Campos nao podem estar em branco!!!!!");
      return;
    }

    alert(
      `
      Nome: ${this.state.name}
      Idade: ${this.state.age}
      Sexo: ${this.state.gender}
      Limite: R$ ${this.state.limit.toFixed(2)}
      Estudante: ${this.state.isStudant}
      `
    );
  }

  render() {
    let gendersArray = this.state.genders || [];

    let genders = gendersArray.map((v, k) => {
      return (
        <Picker.Item
          style={styles.genderText}
          key={k}
          value={v.value}
          label={v.letter}
        />
      );
    });

    return (
      <View style={styles.container}>
        <Image style={styles.img} source={this.state.img} />

        <View style={styles.inputArea}>
          <TextInput
            style={styles.textInput}
            onChangeText={(text) => this.setState({ name: text })}
            placeholder="Digite seu nome"
          />
          <TextInput
            style={styles.textInput}
            onChangeText={(text) => this.setState({ age: text })}
            placeholder="Digite sua idade"
          />

          <Picker
            style={styles.gender}
            selectedValue={this.state.gender}
            onValueChange={(selected) => this.setState({ gender: selected })}
          >
            {genders}
          </Picker>

          <View style={styles.sliderArea}>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={100}
              onValueChange={(value) => this.setState({ limit: value })}
              value={this.state.limit}
            />
            <Text style={styles.textLimit}>
              Limite: R$ {this.state.limit.toFixed(2)}
            </Text>
          </View>

          <View style={styles.switchArea}>
            <Text style={styles.textStudant}>Estudante?: </Text>
            <Switch
              style={styles.switch}
              onValueChange={(selected) =>
                this.setState({ isStudant: selected })
              }
              value={this.state.isStudant}
            />
          </View>

          <TouchableOpacity style={styles.btn} onPress={this.register}>
            <Text style={styles.btnText}>Cadastrar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#D9A299",
  },
  inputArea: {
    backgroundColor: "#FAF7F3",
    borderRadius: 10,
    padding: 30,
    marginTop: 150,
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
  textInput: {
    borderWidth: 2,
    borderStyle: "solid",
    borderColor: "#DCC5B2",
    borderRadius: 5,
    padding: 10,
    height: 50,
    width: "100%",
  },
  img: {
    borderStyle: "solid",
    borderColor: "#DCC5B2",
    borderRadius: 100,
  },
  gender: {
    justifyContent: "center",
    width: "100%",
    height: 130,
  },
  genderText: {
    color: "#C8ACD6",
  },
  sliderArea: {
    width: "100%",
    gap: 10,
  },
  slider: {
    width: "100%",
  },
  textLimit: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#D9A299",
  },
  switchArea: {
    flexDirection: "row",
    gap: 10,
  },
  textStudant: {
    fontSize: 20,
    fontWeight: "bold",
    alignItems: "center",
    color: "#D9A299",
  },
  switch: {
    alignItems: "center",
  },
  btn: {
    backgroundColor: "#DCC5B2",
    justifyContent: "center",
    alignItems: "center",
    padding: 10,
    height: 50,
    width: 200,
    borderRadius: 5,
  },
  btnText: {
    textAlign: "center",
    color: "#FFFF",
    fontSize: 20,
    fontWeight: "bold",
    color: "#D9A299",
  },
});
