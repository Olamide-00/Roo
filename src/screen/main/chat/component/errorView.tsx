import React from "react";
import { View, TouchableOpacity } from "react-native";
import { BoldText } from "../../../../component/common/text";

interface ErrorViewProps {
  error: string;
  onRetry: () => void;
  onGoBack: () => void;
  primaryColor?: string;
}

export const ErrorView: React.FC<ErrorViewProps> = ({
  error,
  onRetry,
  onGoBack,
  primaryColor = "#007AFF",
}) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <BoldText style={{ color: "red", marginBottom: 10, textAlign: "center" }}>
        Connection Failed
      </BoldText>
      <BoldText style={{ textAlign: "center", marginBottom: 20, fontSize: 14 }}>
        {error}
      </BoldText>

      <TouchableOpacity
        onPress={onRetry}
        style={{
          padding: 12,
          backgroundColor: primaryColor,
          borderRadius: 5,
          minWidth: 150,
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <BoldText style={{ color: "white" }}>Retry Connection</BoldText>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onGoBack}
        style={{
          padding: 12,
          backgroundColor: "#666",
          borderRadius: 5,
          minWidth: 150,
          alignItems: "center",
        }}
      >
        <BoldText style={{ color: "white" }}>Go Back</BoldText>
      </TouchableOpacity>
    </View>
  );
};
