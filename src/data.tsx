import {
  IoLogoFacebook,
  IoLogoTwitter,
  IoLogoInstagram,
  IoWallet,
  IoWalkSharp,
  IoBed,
} from "react-icons/io5";

import tour1 from "@/assets/images/tour-1.jpeg";
import tour2 from "@/assets/images/tour-2.jpeg";
import tour3 from "@/assets/images/tour-3.jpeg";
import tour4 from "@/assets/images/tour-4.jpeg";

export const navLinks = [
  { id: 1, text: "Home", href: "#home" },
  { id: 2, text: "About", href: "#about" },
  { id: 3, text: "Services", href: "#services" },
  { id: 4, text: "Tours", href: "#tours" },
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

export const tours = [
  {
    id: 1,
    image: tour1,
    date: "August 26, 2020",
    title: "Tibet Adventure",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "China",
    days: 6,
    price: 2100,
  },
  {
    id: 2,
    image: tour2,
    date: "October 1, 2020",
    title: "Best of Java",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "Indonesia",
    days: 11,
    price: 1400,
  },
  {
    id: 3,
    image: tour3,
    date: "September 15, 2020",
    title: "Explore Hongkong",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "Hongkong",
    days: 8,
    price: 5000,
  },
  {
    id: 4,
    image: tour4,
    date: "December 5, 2019",
    title: "Kenya Highlights",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.",
    location: "kenya",
    days: 20,
    price: 3300,
  },
];
