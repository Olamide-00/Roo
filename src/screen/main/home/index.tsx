import React from "react";
import { StyleSheet, View } from "react-native";
import Layout from "../../../component/layout";
import HomeHeader from "../../../component/homeHeader";
import Spacer from "../../../component/common/spacer";
import Favourite from "../../../component/fav";
import ForYou from "../../../component/forYou";
import { styles } from "./style";
import { useUser } from "../../../api/hook/useUser";

export default function Home() {
  const { useFav } = useUser();
  const {
    data: favData,
    isPending: favLoading,
    refetch: refetchFav,
  } = useFav();


  return (
    <Layout>
      <View style={styles.container}>
        <Spacer size={2} />
        <HomeHeader />
        <Spacer size={0.6} />
        <Favourite favourites={favData?.data || []} isLoading={favLoading} />
        <ForYou />
      </View>
    </Layout>
  );
}
