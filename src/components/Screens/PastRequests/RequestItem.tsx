import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { Request } from "@/constants/mock-data";
import { useColor } from "@/hooks/useColor";
import { useRouter } from "expo-router";
import { ArrowRight } from "lucide-react-native";
import { TouchableOpacity } from "react-native";
import StatusBadge from "../../ui/StatusBadge";

const RequestItem = ({ request }: { request: Request }) => {
  const bg = useColor("card");

  const router = useRouter();
  const goToRequestDetails = () => {
    router.push({
      pathname: "/RequestDetails",
      params: {
        reqId: request.id,
      },
    });
  };

  return (
    <TouchableOpacity
      onPress={goToRequestDetails}
      style={{
        padding: 20,
        borderRadius: 25,
        borderColor: "#383839",
        borderWidth: 2,
        backgroundColor: bg,
        flexDirection: "row",
        marginHorizontal: 10,
        // marginVertical:6
      }}
    >
      {/*Details*/}
      <View style={{ flex: 1, marginRight: 10 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ color: "#8f2de2", fontSize: 14 }}>{request.id}</Text>
          <StatusBadge status={request.status} />
        </View>
        <Text
          style={{
            fontSize: 20,
            marginTop: 5,
          }}
        >
          {request.warehouse}
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: "#7a7a7c",
            marginTop: 5,
          }}
        >
          {request.requestDate}
        </Text>
      </View>

      {/*Arrow Icon*/}
      <View style={{ justifyContent: "center" }}>
        <ArrowRight color={"white"} />
      </View>
    </TouchableOpacity>
  );
};

export default RequestItem;
