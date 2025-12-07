import { TouchableOpacity, View } from "react-native";
import Layout from "../../../component/layout";
import { BoldText, RegularText } from "../../../component/common/text";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "./style";
import Spacer from "../../../component/common/spacer";
import { getStartedData } from "../../../constant/data";
import { COLORS } from "../../../constant/color";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/auth/stack/stack";

type GetStartedScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'GetStarted'
>;

interface Props {
  navigation: GetStartedScreenNavigationProp;
}

export default function GetStarted({ navigation }: Props) {
  return (
    <Layout>
      <View style={styles.root}>
        <Ionicons name="person-add-outline" size={35} />
        <Spacer size={1} />
        <BoldText size="xl" color="black">
          Register
        </BoldText>
        <View style={styles.loginContainer}>
          <RegularText size="sm">Already have an Account?</RegularText>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <RegularText size="sm" color="secondary">login here -></RegularText>
          </TouchableOpacity>
        </View>
        <View style={styles.btnContainer}>
            {
                getStartedData.map((data) => (
                    <TouchableOpacity style={styles.btn} key={data.id} onPress={() => navigation.navigate(data.screen)}>
                        <Ionicons name={data.logo} size={30} color={COLORS.brand}/>
                        <Spacer size={4}/>
                        <RegularText size="sm" color="gray" style={{marginBottom: 5}}>with</RegularText>
                        <RegularText size="md">{data.title}</RegularText>
                    </TouchableOpacity>
                ))
            }
        </View>
      </View>
    </Layout>
  );
}
