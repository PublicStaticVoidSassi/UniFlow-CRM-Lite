import { Linking } from "react-native";

export class PhoneManager {
  static async callNumber(phone?: string) {
    await Linking.openURL(`tel:${phone?.trim().replaceAll(" ", "")}`);
  }
}
