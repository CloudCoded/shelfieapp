import "react-native-url-polyfill/auto";
import { Client, Account, Avatars, Databases  } from "react-native-appwrite";

export const client = new Client()
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("6b1c06d5002a7db0da2e")
  .setPlatform("dev.ouibaitori.shelfie");

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);