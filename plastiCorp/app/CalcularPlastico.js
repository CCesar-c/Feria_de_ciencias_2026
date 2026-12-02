import { useState } from "react";
import { ScrollView, View, Text, Keyboard } from "react-native";
import estilo from "../style/global";
import AntDesign from "@expo/vector-icons/AntDesign";
import { LineChart, PieChart } from "react-native-chart-kit/v2";
import {
  FadeIn,
  ReducedMotionConfig,
  createAnimatedComponent,
} from "react-native-reanimated";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Botao from "../components/Botao";
import ContainerGradient from "../simple_code/ContainerGradient";
import Input from "../components/Input";
import PreguntaModulo from "../simple_code/PreguntaModulo";

export default function calcularPlastico() {
  Keyboard.addListener("keyboardDidShow", () => {
    setHeightHidden(Keyboard.metrics().height);
  });
  Keyboard.addListener("keyboardDidHide", () => {
    setHeightHidden(0);
  });
  const [largura, setLargura] = useState(350);
  const [heightHidden, setHeightHidden] = useState(10);
  const AnimatedView = createAnimatedComponent(View);
  const [restPlatico, setRestPlatico] = useState(1);
  const [fadeIn, setfadeIn] = useState();

  const [peso, setPeso] = useState(0);
  const [idade, setIdade] = useState(0);
  const [litrosAgua, setLitrosAgua] = useState(0);
  const [comidaPlastico, setComidaPlastico] = useState(0);

  let tempAgua,
    tempComida,
    tempUtensilios,
    resPlasticoTemp,
    quantidade_cartoes_dia,
    restoMinimoPlastico;
  restoMinimoPlastico = restPlatico * 0.01;
  quantidade_cartoes_dia = (restoMinimoPlastico / 8680000000) * 100;

  var data = [
    { tipo: "eliminado", valor: restPlatico * 0.99 },
    { tipo: "fica", valor: restPlatico * 0.01 },
  ];
  var dataLine = [
    { month: "jan", valor: restoMinimoPlastico * 31 },
    { month: "fev", valor: restoMinimoPlastico * (31 + 28) },
    { month: "mar", valor: restoMinimoPlastico * (31 + 28 + 31) },
    { month: "abr", valor: restoMinimoPlastico * (31 + 28 + 31 + 30) },
    { month: "maio", valor: restoMinimoPlastico * (31 + 28 + 31 + 30 + 31) },
    {
      month: "jun",
      valor: restoMinimoPlastico * (31 + 28 + 31 + 30 + 31 + 30),
    },
    {
      month: "jul",
      valor: restoMinimoPlastico * (31 + 28 + 31 + 30 + 31 + 30 + 31),
    },
    {
      month: "ago",
      valor: restoMinimoPlastico * (31 + 28 + 31 + 30 + 31 + 30 + 31 + 31),
    },
    {
      month: "set",
      valor: restoMinimoPlastico * (31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30),
    },
    {
      month: "out",
      valor:
        restoMinimoPlastico * (31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30 + 31),
    },
    {
      month: "nov",
      valor:
        restoMinimoPlastico *
        (31 + 28 + 31 + 30 + 31 + 30 + 31 + 31 + 30 + 31 + 30),
    },
    { month: "dez", valor: restoMinimoPlastico * 365 },
  ];
  return (
    <ContainerGradient>
      <ReducedMotionConfig mode="never" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={[
            {
              flex: 1,
              height: "stretch",
              minWidth: "90%",
              maxWidth: "90%",
              boxShadow: "0px 0px 10px 0.1px black",
              alignSelf: "center",
              borderColor: "black",
              borderWidth: 1,
              padding: 10,
              margin: 10,
              gap: 10,
              backgroundImage: "radial-gradient(transparent 20%, white)",
            },
            estilo.card,
          ]}
        >
          <Text
            style={[estilo.titulo, { color: "black", textAlign: "center" }]}
          >
            Calculo de Plastico Diario
          </Text>
          <PreguntaModulo
            styleTitle={{
              color: "black",
              fontSize: 20,
              fontWeight: "bold",
            }}
            styleSubtitle={{
              color: "black",
              fontSize: 20,
              overflow: "visible",
            }}
            titulo={"Modulo 1: Consumo de agua"}
            subtitulos={[
              "Quanta litros de agua consumiu hoje (L)?",
              "De que tipo frecuentemente? ",
            ]}
            nomesOptions={[
              { nome: "Agua da torneira" },
              { nome: "Agua de galão" },
              { nome: "Agua de garrafa comprada" },
              { nome: "Agua de filtro " },
            ]}
            inputOptions={{
              placeholder: "escreva aqui",
              value: litrosAgua,
              onChangeText: (value) => {
                setLitrosAgua(value);
              },
            }}
            retornarChecks={(value) => {
              tempAgua = value;
            }}
          />
          <PreguntaModulo
            styleTitle={{
              color: "black",
              fontSize: 20,
              fontWeight: "bold",
            }}
            styleSubtitle={{
              color: "black",
              fontSize: 20,
              overflow: "visible",
            }}
            titulo={"Modulo 2: Alimentos e recipientes"}
            subtitulos={["Quantas vezes comeu hoje?", "Selecione seus habitos"]}
            nomesOptions={[
              { nome: "Usa um pote plastico no micro-ondas?" },
              { nome: "envolve comida em plastico?" },
              { nome: "come mariscos e peixes?" },
              { nome: "consome comida en pote unicel ou plastico" },
            ]}
            inputOptions={{
              placeholder: "escreva aqui",
              value: comidaPlastico,
              onChangeText: (value) => {
                setComidaPlastico(value);
              },
            }}
            retornarChecks={(value) => {
              tempComida = value;
            }}
          />
          <PreguntaModulo
            styleTitle={{
              color: "black",
              fontSize: 20,
              fontWeight: "bold",
            }}
            styleSubtitle={{
              color: "black",
              fontSize: 20,
              overflow: "visible",
              lineHeight: 0,
            }}
            inputShow={false}
            titulo={"Modulo 3: Utensilios e Vida"}
            subtitulos={[
              "                                                                         ",
            ]}
            nomesOptions={[
              { nome: "Usa tabuada de cortar de plastico?" },
              { nome: "Usa espatula de plastico?" },
              { nome: "Costuma beber en copos descartaveis?" },
            ]}
            flexdirectionend="column"
            retornarChecks={(value) => {
              tempUtensilios = value;
            }}
          />
          <Input
            placeholder="Quanto voce pesa kg?"
            value={peso}
            onChangeText={(t) => setPeso(Number(t))}
          />
          <Input
            placeholder="Qual e a sua idade?"
            value={idade}
            onChangeText={(t) => setIdade(Number(t))}
          />
          <Botao
            style={{
              alignSelf: "center",
            }}
            children={"Fazer o calculo"}
            onPress={() => {
              ((resPlasticoTemp =
                ((tempAgua[0]?.state ? 20 : 0) +
                  (tempAgua[1]?.state ? 5000 : 0) +
                  (tempAgua[2]?.state ? 17500 : 0) +
                  (tempAgua[3]?.state ? 2 : 0)) *
                  litrosAgua +
                comidaPlastico * 100 +
                ((tempComida[0]?.state ? 130000 : 0) +
                  (tempComida[1]?.state ? 150 : 0) +
                  (tempComida[2]?.state ? 250 : 0) +
                  (tempComida[3]?.state ? 2000 : 0)) +
                ((tempUtensilios[0]?.state ? 200 : 0) +
                  (tempUtensilios[1]?.state ? 15 : 0) +
                  (tempUtensilios[2]?.state ? 25000 : 0))),
                setRestPlatico(resPlasticoTemp));
              console.log(restPlatico);
              setfadeIn(FadeIn.duration(300));
            }}
          />
          <View
            style={{
              height: restPlatico == 0 ? heightHidden : 0,
            }}
          />
        </View>
        {restPlatico != 0 ? (
          <AnimatedView
            entering={fadeIn}
            style={[
              estilo.card,
              {
                minHeight: "100%",
                minWidth: "90%",
                maxWidth: "90%",
                alignItems: "center",
                flexDirection: "column",
                alignSelf: "center",
                rowGap: 10,
                borderWidth: 1,
                borderColor: "rgba(0,0,0,0.09)",
                margin: 10,
                padding: 10,
              },
            ]}
          >
            <Text
              style={[
                estilo.subtitle,
                {
                  alignSelf: "center",
                  textAlign: "center",
                  color: "white",
                  margin: 5,
                },
              ]}
            >
              Total de microplasticos que passarão seu corpo:
              <Text> {restPlatico}</Text>
            </Text>

            <View
              onLayout={(e) => {
                const { width } = e.nativeEvent.layout;
                setLargura(width * 0.9);
              }}
              style={{
                height: "stretch",
                minWidth: "90%",
                maxWidth: "90%",
                borderRadius: 10,
                borderWidth: 1,
                padding: 20,
                backgroundColor: "#14171C",
                boxShadow: "0px 0px 8px 1px cyan",
              }}
            >
              <Text
                style={[
                  estilo.textito,
                  {
                    backgroundColor: "white",
                    borderRadius: 10,
                    color: "black",
                    textAlign: "center",
                  },
                ]}
              >
                Quantidade de plastico por dia geral:
              </Text>
              <PieChart
                data={data}
                labelKey="tipo"
                valueKey="valor"
                theme={{
                  background: "#14171C",
                  text: "white",
                }}
                legend={true}
                selectedIndex={0}
                colors={["gray", "red"]}
                arcLabels={{
                  minPercentage: 0,
                  reservedWidth: 50,
                  formatLabel: ({ label, valueLabel }) =>
                    `${label}: ${valueLabel}`,
                }}
                height={largura}
                width={largura}
              />
            </View>
            <View
              style={{
                height: "stretch",
                minWidth: "90%",
                maxWidth: "90%",
                borderRadius: 10,
                borderWidth: 1,
                padding: 20,
                boxShadow: "0px 0px 8px 1px cyan",
                backgroundColor: "#14171C",
              }}
            >
              <Text
                style={[
                  estilo.textito,
                  {
                    backgroundColor: "white",
                    borderRadius: 10,
                    color: "black",
                    textAlign: "center",
                  },
                ]}
              >
                Quantidade de plastico por mes do que sobrou no seu corpo:
              </Text>
              <LineChart
                data={dataLine}
                scrollable
                theme={{
                  background: "#14171C",
                  plotBackground: "#14171C",
                  text: "white",
                }}

                interaction={{
                  mode: "scrub",
                  selectionPersistence: "whileActive",
                }}
                tooltip={{
                  shared: true,
                  anchor: "point",
                  placement: "above",
                  offset: 18,
                  positionAnimationDuration: 320,
                }}
                crosshair
                visiblePoints={7}
                yAxisLabelWidth={"stable"}
                xKey="month"
                yKey="valor"
                height={300}
                width={largura}
              />
            </View>
            <View
              style={{
                height: "stretch",
                minWidth: "90%",
                maxWidth: "90%",
                borderRadius: 10,
                borderWidth: 1,
                padding: 20,
                backgroundColor: "#14171C",
                boxShadow: "0px 0px 8px 1px cyan",
              }}
            >
              <Text
                style={[
                  estilo.textito,
                  {
                    backgroundColor: "white",
                    borderRadius: 10,
                    color: "black",
                    textAlign: "center",
                  },
                ]}
              >
                Quantidade de plastico em kg em base do seu peso(kg)
              </Text>
              <FontAwesome6
                name="bottle-water"
                color="white"
                size={150}
                style={{ alignSelf: "center" }}
              />

              <Text style={[estilo.textito, { marginTop: 10 }]}>
                Quantidade de plaste base em seu corpo:
                {"\n"} - Peso: {(restPlatico / 11500000000).toFixed(10)}
                {"\n"}- Em porcentagem:{" "}
                {(
                  ((restPlatico / 11500000000).toFixed(10) / peso) *
                  100
                ).toFixed(10) + "%"}
              </Text>
            </View>
            <View
              style={{
                flex: 1,
                height: "stretch",
                minWidth: "90%",
                maxWidth: "90%",
                padding: 20,
                borderRadius: 10,
                backgroundColor: "#14171C",
                boxShadow: "0px 0px 8px 1px cyan",
              }}
            >
              <Text
                style={[
                  estilo.textito,
                  {
                    backgroundColor: "white",
                    borderRadius: 10,
                    color: "black",
                    textAlign: "center",
                  },
                ]}
              >
                O plástico acumulado no seu corpo equivale a quantos cartões de
                crédito:
              </Text>
              <AntDesign
                name="credit-card"
                color="white"
                size={150}
                style={{ alignSelf: "center" }}
              />
              <Text style={estilo.textito}>
                {"\n- Dia: " + quantidade_cartoes_dia.toFixed(10) + "%"}
                {"\n- Mes: " + (quantidade_cartoes_dia * 30).toFixed(10) + "%"}
                {"\n- ano: " + (quantidade_cartoes_dia * 365).toFixed(10) + "%"}
                {"\n- 10 anos: " +
                  (quantidade_cartoes_dia * 3650).toFixed(10) +
                  "%"}
                {"\n- 50 anos: " +
                  (quantidade_cartoes_dia * (3650 * 5)).toFixed(10) +
                  "%"}
              </Text>
            </View>
          </AnimatedView>
        ) : null}
      </ScrollView>
    </ContainerGradient>
  );
}
