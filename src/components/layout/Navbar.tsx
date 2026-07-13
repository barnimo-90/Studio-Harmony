"use client";

import { Home, BookOpen, Briefcase, Image as ImageIcon, GraduationCap, Mail } from 'lucide-react';
import { NavBar } from "@/components/ui/tubelight-navbar";
import StaggeredMenu from "@/components/ui/StaggeredMenu";

export default function Navbar() {
  const navItems = [
    { name: 'Home', url: '#home', icon: Home },
    { name: 'Story', url: '#story', icon: BookOpen },
    { name: 'Services', url: '#services', icon: Briefcase },
    { name: 'Portfolio', url: '#portfolio', icon: ImageIcon },
    { name: 'Academy', url: '#academy', icon: GraduationCap },
    { name: 'Contact', url: '#contact', icon: Mail }
  ];

  const staggeredMenuItems = navItems.map(item => ({
    label: item.name,
    link: item.url,
    ariaLabel: `Go to ${item.name}`
  }));

  const socialItems = [
    { label: 'Instagram', link: 'https://instagram.com' },
    { label: 'Twitter', link: 'https://twitter.com' },
    { label: 'YouTube', link: 'https://youtube.com' }
  ];

  return (
    <>
      <NavBar items={navItems} className="hidden md:block" />
      <StaggeredMenu
        position="right"
        items={staggeredMenuItems}
        socialItems={socialItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#fff"
        openMenuButtonColor="#000"
        changeMenuColorOnOpen={true}
        colors={['#18181b', '#09090b']} // zinc-900, zinc-950 for premium feel
        logoUrl="/icon.jpg"
        accentColor="#fff"
        isFixed={true}
      />
    </>
  );
}
