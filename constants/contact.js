

import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";

export const contactInfo = [
  {
    title: "Email Us",
    description: "Drop us an email anytime.",
    value: "hello@plantiva.com",
    href: "mailto:hello@plantiva.com",
    icon: Mail,
  },
  {
    title: "Call Us",
    description: "We are happy to help.",
    value: "+1 234 567 890",
    href: "tel:+1234567890",
    icon: Phone,
  },
  {
    title: "Our Location",
    description: "Come visit our store.",
    value: "123 Green Street, New York",
    href: "#",
    icon: MapPin,
  },
  {
    title: "Working Hours",
    description: "We are here for you.",
    value: "Mon - Sat, 9 AM - 6 PM",
    href: null,
    icon: Clock,
  },
];
