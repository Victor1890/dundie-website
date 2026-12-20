export interface NavLink {
  label: string;
  href: string;
}

export const navigation: NavLink[] = [
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/#faq" },
];

export const footerLinks: NavLink[] = [{ label: "Home", href: "/" }];
