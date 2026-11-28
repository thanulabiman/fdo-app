import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/ui/StatusBadge";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { useColor } from "@/hooks/useColor";
import { Plus, Truck } from "lucide-react-native";
import React from "react";

const DistributionsMain = () => {
  const bg = useColor("card");

  return (
    <View style={{ padding: 20 }}>
      <Text variant="title">Distributions</Text>
      <Text variant="caption" style={{ marginTop: 5 }}>
        Manage your active distribution run, record deliveries and submit
        returns
      </Text>

      <View
        style={{
          borderRadius: 25,
          borderColor: "#383839",
          borderWidth: 2,
          backgroundColor: bg,
          marginHorizontal: 10,
          marginTop: 10,
          // marginVertical:6
        }}
      >
        {/*Icon*/}
        <View style={{ flexDirection: "row", padding: 20, gap: 10 }}>
          <View
            style={{
              height: 70,
              width: 70,
              backgroundColor: "#e6bcf5",
              borderRadius: 16,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Truck size={50} color={"#390567"} />
          </View>

          {/*Id and status*/}
          <View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <Text style={{ fontSize: 20 }}>RUN 1010</Text>
              <View>
                <StatusBadge status="In Progress" />
              </View>
            </View>
            <View style={{ flexDirection: "row", marginTop: 5 }}>
              <Text style={{ fontSize: 14, flex: 1, color: "#7a7a7c" }}>
                Request: REQ-1050 - Colombo Central Warehouse
              </Text>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: "row" }}>
          <View
            style={{
              borderWidth: 1,
              borderColor: "#383839",
              padding: 20,
              flex: 1,
            }}
          >
            <Text style={{ fontSize: 16, color: "#7a7a7c" }}>Collected</Text>
            <Text style={{ fontSize: 25, color: "#ffffff" }}>90</Text>
          </View>

          <View
            style={{
              borderWidth: 1,
              borderColor: "#383839",
              padding: 20,
              flex: 1,
            }}
          >
            <Text style={{ fontSize: 16, color: "#7a7a7c" }}>Delivered</Text>
            <Text style={{ fontSize: 25, color: "#ffffff" }}>0</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row" }}>
          <View
            style={{
              borderWidth: 1,
              borderColor: "#383839",
              padding: 20,
              flex: 1,
            }}
          >
            <Text style={{ fontSize: 16, color: "#7a7a7c" }}>Collected</Text>
            <Text style={{ fontSize: 25, color: "#ffffff" }}>90</Text>
          </View>

          <View
            style={{
              borderWidth: 1,
              borderColor: "#383839",
              padding: 20,
              flex: 1,
            }}
          >
            <Text style={{ fontSize: 16, color: "#7a7a7c" }}>Delivered</Text>
            <Text style={{ fontSize: 25, color: "#ffffff" }}>0</Text>
          </View>
        </View>

        <View style={{ padding: 20, gap: 2 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 12, color: "#7a7a7c" }}>Issued</Text>
            <Text style={{ fontSize: 12, color: "#ffffff" }}>6 Aug 2026</Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 12, color: "#7a7a7c" }}>Collected</Text>
            <Text style={{ fontSize: 12, color: "#ffffff" }}>
              10 Aug 2026, 14:41
            </Text>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 12, color: "#7a7a7c" }}>Route</Text>
            <Text style={{ fontSize: 12, color: "#ffffff" }}>
              Colombo North
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          borderRadius: 25,
          borderColor: "#390567",
          borderWidth: 2,
          backgroundColor: bg,
          marginHorizontal: 10,
          marginTop: 10,
          // marginVertical:6
        }}
      >
        <View style={{padding:20,gap:3 }}>
          <Text style={{fontSize:16}}>Ready to deliver to an outlet?</Text>
          <Text style={{ fontSize: 14, color: "#7a7a7c"}}>
            Record each outlet delivery as you complete it during the
            distribution run.
          </Text>

          <View style={{marginTop:3}}>
              <Button variant="success" icon={Plus}>Record Outlet Delivery</Button>
          </View>
        
        </View>
      </View>
    </View>
  );
};

export default DistributionsMain;
