import { View, Text, FlatList } from "react-native";
import React from "react";
import RequestItem from "./RequestItem";
import { MockRequests } from "@/constants/mock-data";

const PastRequestsMain = () => {
  return (
    <View>
      <FlatList style={{marginTop:10}}
        data={MockRequests}
        renderItem={({index, item}) => <RequestItem request={(item)}/>}
        keyExtractor={(item)=>item.id}
        ItemSeparatorComponent={()=><View style={{height:10}}/>}
      />
    </View>
  );
};

export default PastRequestsMain;
