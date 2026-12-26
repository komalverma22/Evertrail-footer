// All footer copy and destinations live here. Copy matches the Figma file.
// Replace the "#..." routes and the social profile URLs with your real ones.
import facebook from "../assets/icons/facebook.svg";
import twitter from "../assets/icons/twitter.svg";
import instagram from "../assets/icons/instagram.svg";
import linkedin from "../assets/icons/linkedin.svg";
import location from "../assets/icons/location.svg";
import phone from "../assets/icons/phone.svg";
import mail from "../assets/icons/mail.svg";
import world from "../assets/icons/world.svg";

export const brand = {
  name: "EVERTRAIL",
  tagline: ["We believe a greener tomorrow.", "Sustainable living for a better", "and brighter future."],
};

export const socials = [
  { label: "Facebook", icon: facebook, href: "https://www.facebook.com/" },
  { label: "Twitter", icon: twitter, href: "https://twitter.com/" },
  { label: "Instagram", icon: instagram, href: "https://www.instagram.com/" },
  { label: "LinkedIn", icon: linkedin, href: "https://www.linkedin.com/" },
];

export const quickLinks = {
  title: "QUICK LINKS",
  links: [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about-us" },
    { label: "Services", href: "#services" },
    { label: "Blog", href: "#blog" },
    { label: "Features", href: "#features" },
  ],
};

export const protocols = {
  title: "PROTOCOLS",
  links: [
    { label: "The Golden Path", href: "#the-golden-path" },
    { label: "Careers", href: "#careers" },
    { label: "Product", href: "#product" },
    { label: "Contact Us", href: "#contact-us" },
  ],
};

// size / gap / top are the values from the Figma "CONTACT US" group.
export const contact = {
  title: "CONTACT US",
  items: [
    { label: "123 Green Street, Eco City", icon: location, size: 28.06, gap: 10, top: 0, nudge: 1, href: "https://www.google.com/maps/search/?api=1&query=123+Green+Street+Eco+City" },
    { label: "+123 456 7890 12", icon: phone, size: 27.42, gap: 10, top: 52.2, href: "tel:+123456789012" },
    { label: "hello@evertrail.com", icon: mail, size: 25.39, gap: 14, top: 99.54, href: "mailto:hello@evertrail.com" },
    { label: "www.evertrail.com", icon: world, size: 25.39, gap: 15, top: 145.52, href: "https://www.evertrail.com" },
  ],
};

export const legal = {
  copyright: "© 2026 Evertrail, Inc. All rights reserved.",
  links: [
    { label: "Privacy Policy", href: "#privacy-policy" },
    { label: "Terms of Service", href: "#terms-of-service" },
    { label: "Cookie Policy", href: "#cookie-policy" },
  ],
};
