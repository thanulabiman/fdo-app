import CardContainer from "@/components/ui/CardContainer";
import LabelContainer from "@/components/ui/LabelContainer";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { MockRequests } from "@/constants/mock-data";
import { useColor } from "@/hooks/useColor";
import { useLocalSearchParams } from "expo-router";
import StatusBadge from "../../ui/StatusBadge";

const RequestDetailsMain = () => {
  const params: any = useLocalSearchParams();

  const request = MockRequests.find((r) => r.id == params.reqId);

  const bg = useColor("card");

  if (!request)
    return (
      <Text style={{ fontSize: 22, justifyContent: "center" }}>
        Request cannot be found
      </Text>
    );
  return (
    <View>
      <CardContainer>
        <View style={{ marginRight: 10 }}>
          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            <Text style={{ color: "#8f2de2", fontSize: 22 }}>{request.id}</Text>
            <StatusBadge status={request.status} />
          </View>
        </View>
      </CardContainer>

      <CardContainer>
        <View style={{ gap: 20 }}>
          <LabelContainer label="Warehouse" value={request.warehouse} />
          {/*Row 1*/}
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1 }}>
              <LabelContainer
                label="Request Date"
                value={request.requestDate}
              />
            </View>

            <View style={{ flex: 1 }}>
              <LabelContainer
                label="Decision Date"
                value={request.decisionDate}
              />
            </View>
          </View>

          {/*Row 2 */}
          <View style={{ flexDirection: "row" }}>
            <View style={{ flex: 1 }}>
              <LabelContainer label="Decided by" value={request.decidedBy} />
            </View>

            <View style={{ flex: 1 }}>
              <LabelContainer
                label="Distribution Run"
                value={request.destributionRun ? request.destributionRun : "-"}
              />
            </View>
          </View>

          {/*Row 3*/}
          <View>
            <Text style={{ fontSize: 14, color: "#7a7a7c" }}>Run Status</Text>
            <View style={{ alignSelf: "flex-start", marginTop: 5 }}>
              <StatusBadge status={request.runStatus} />
            </View>
          </View>
        </View>
      </CardContainer>

      <CardContainer>
        <LabelContainer label="Request Note" value={request.note ? request.note : "-"} valueStyle={{fontSize:17}}/>
      </CardContainer>
    </View>
  );
};

export default RequestDetailsMain;
