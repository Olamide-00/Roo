import { ImageSourcePropType } from "react-native";

interface OnboardingItem {
  title: string;
  description: string;
  photo: ImageSourcePropType;
}

export const onboardingData: OnboardingItem[] = [
  {
    title: "Connect with Friends",
    description: "Stay connected with friends and family around the world",
    photo: require("../../assets/image/photo.png"),
  },
  {
    title: "Share Moments",
    description: "Share your special moments with your loved ones",
    photo: require("../../assets/image/photo1.png"),
  },
  {
    title: "Join Communities",
    description: "Find and join communities that share your interests",
    photo: require("../../assets/image/photo2.png"),
  },
];

export const genderOptions = [
  {
    id: 1,
    value: "Male",
  },
  {
    id: 2,
    value: "Female",
  },
];

//status options
export const statusOptions = [
  {
    id: 1,
    value: "Single",
  },
  {
    id: 2,
    value: "Married",
  },
];

// Example of options with labels
export const countryOptions = [
  {
    id: 1,
    value: "NG",
    label: "Nigeria",
  },
  {
    id: 2,
    value: "US",
    label: "United States",
  },
];

export const getStartedData = [
  {
    id: 1,
    logo: "logo-apple" as const,
    title: "Apple",
    screen: "SignUp",
  },
  {
    id: 2,
    logo: "mail-outline" as const,
    title: "Email",
    screen: "SignUp",
  },
];

export const fav = [
  {
    id: 6,
    photo: require("../../assets/image/photo2.png"),
  },
  {
    id: 1,
    photo: require("../../assets/image/photo.png"),
  },
  {
    id: 7,
    photo: require("../../assets/image/photo1.png"),
  },
  {
    id: 8,
    photo: require("../../assets/image/photo2.png"),
  },
  {
    id: 9,
    photo: require("../../assets/image/photo1.png"),
  },
  {
    id: 10,
    photo: require("../../assets/image/photo.png"),
  },
];

export interface ForYouUser {
  id: number;
  name: string;
  age: number;
  location: string;
  online: boolean;
  photo: any;
  liked?: boolean;
}

export const forYouData: ForYouUser[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    age: 24,
    location: "New York City",
    online: true,
    photo: require("../../assets/image/photo.png"),
  },
  {
    id: 2,
    name: "Emma Davis",
    age: 27,
    location: "Los Angeles",
    online: false,
    photo: require("../../assets/image/photo1.png"),
  },
  {
    id: 3,
    name: "Michael Smith",
    age: 29,
    location: "Chicago",
    online: true,
    photo: require("../../assets/image/photo2.png"),
  },
  {
    id: 4,
    name: "Jessica Brown",
    age: 25,
    location: "Miami",
    online: true,
    photo: require("../../assets/image/photo.png"),
  },
  {
    id: 5,
    name: "David Wilson",
    age: 28,
    location: "San Francisco",
    online: false,
    photo: require("../../assets/image/photo1.png"),
  },
  {
    id: 6,
    name: "Olivia Taylor",
    age: 26,
    location: "Seattle",
    online: true,
    photo: require("../../assets/image/photo2.png"),
  },
];
