import { View } from "@/components/ui/view";
import { Text } from "@/components/ui/text";
import React from "react";
import { statusStyles } from "@/constants/statuses";

type StatusBadgeProps = {
  status: keyof typeof statusStyles;
};

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const colors = statusStyles[status];

  return (
    <View>
    <Text
      style={{
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.background,
        color: colors.text,
        padding: 5,
        justifyContent: "center",
        textAlignVertical: "center",
        paddingHorizontal: 8,
        borderRadius: 25,
        fontSize: 14,
      }}
    >
      {status}
    </Text>
    </View>
  );
};

export default StatusBadge;
