import {
  IoLogoFacebook,
  IoLogoTwitter,
  IoLogoInstagram,
  IoWallet,
  IoWalkSharp,
  IoBed,
} from "react-icons/io5";

export const navLinks = [
  { id: 1, text: "Home", href: "#" },
  { id: 2, text: "About", href: "#" },
  { id: 3, text: "Services", href: "#" },
  { id: 4, text: "Tours", href: "#" },
];

export const socialLinks = [
  { id: 1, logo: IoLogoFacebook, href: "https://www.facebook.com/" },
  { id: 2, logo: IoLogoTwitter, href: "https://x.com/" },
  { id: 3, logo: IoLogoInstagram, href: "https://www.instagram.com/" },
];

export const services = [
  {
    id: 1,
    icon: IoWallet,
    title: "Saving Money",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.",
  },
  {
    id: 2,
    icon: IoWalkSharp,
    title: "Endless Hiking",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.",
  },
  {
    id: 3,
    icon: IoBed,
    title: "Amazing Comfort",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.",
  },
];
