import { View } from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";

type Props = {
  size?: number;
};
export default function Spacer({ size = 4 }: Props) {
  return (
    <View
      style={{
        marginVertical: hp(size),
      }}
    />
  );
}
