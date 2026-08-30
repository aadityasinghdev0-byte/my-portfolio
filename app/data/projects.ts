export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: "Machi Wear E-Commerce UI",
    category: "Entrepreneurship & UI/UX",
    description: "Brand identity, web interface, and full e-commerce design system created for Machi Wear apparel brand.",
    tags: ["UI/UX", "Figma", "React", "E-Commerce"],
    // Yahan se link hata diya gaya hai
  },
  {
    id: 2,
    title: "Stationery Billing & Management Software",
    category: "Desktop Application",
    description: "A billing and inventory management system designed for stationery businesses to generate invoices, track stock, and manage daily sales.",
    tags: ["Billing Software", "Inventory System", "Desktop App"],
  },
  {
    id: 3,
    title: "School Management & IT Operations",
    category: "IT Infrastructure",
    description: "Streamlined digital systems, network management, and software support at EuroKids Pre-School Birgunj.",
    tags: ["IT Operations", "Network Management", "System Support"],
  },
];