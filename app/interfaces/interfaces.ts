export interface BookingData {
  doctor_id: number;
}

// typeguard for checking if a value is a BookingData
export function isBookingData(value: any): value is BookingData {
  return (
    typeof value === "object" &&
    value !== null &&
    "doctor_id" in value &&
    typeof value.doctor_id === "number"
  );
}

export interface ChatMessage {
  role: "user" | "assistant";
  message: string;
}

// typeguard for checking if a value is a ChatMessage
export function isChatMessage(value: any): value is ChatMessage {
  return (
    typeof value === "object" &&
    value !== null &&
    "role" in value &&
    typeof value.role === "string" &&
    "message" in value &&
    typeof value.message === "string"
  );
}

export type ChatItem = ChatMessage | BookingData;
