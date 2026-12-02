import coverImage from "@/assets/p-alhadi-cargo.webp";
import logoImage from "@/assets/alhadi-cargo/logo.webp";
import splashScreen from "@/assets/alhadi-cargo/splash.webp";
import portalsScreen from "@/assets/alhadi-cargo/portals.webp";
import dashboardScreen from "@/assets/alhadi-cargo/dashboard.webp";
import trackScreen from "@/assets/alhadi-cargo/track.webp";
import cargoDetailsScreen from "@/assets/alhadi-cargo/cargo-details.webp";
import timelineScreen from "@/assets/alhadi-cargo/timeline.webp";
import alertsScreen from "@/assets/alhadi-cargo/alerts.webp";
import profileScreen from "@/assets/alhadi-cargo/profile.webp";

export interface GalleryScreen {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export const ALHADI_CARGO_PROJECT = {
  name: "Alhadi Cargo Logistics App",
  category: "Flutter Mobile Application / Cargo & Logistics Management",
  shortCategory: "Flutter Mobile App • Cargo & Logistics",
  githubUrl: "https://github.com/Inayatullah325/alhadi_cargo",
  coverImage,
  logo: logoImage,
  cardDescription:
    "Cargo tracking and logistics management app for Bahrain-to-Pakistan shipments, featuring Admin & Customer dashboards, real-time container tracking, FCM & WhatsApp alerts, Excel import/export, and English/Urdu support.",
  fullDescription:
    "Alhadi Cargo is a cargo tracking and logistics management mobile application designed to manage shipments from Bahrain to Pakistan. It provides a complete solution for cargo administrators and customers to manage shipments, track containers, and monitor delivery progress.",
  cardTech: [
    "Flutter & Dart",
    "Cloud Firestore",
    "Riverpod",
    "FCM",
    "Excel Import/Export",
    "EN / Urdu",
  ],
  techStack: [
    "Flutter & Dart",
    "Firebase Authentication",
    "Cloud Firestore",
    "Firebase Storage",
    "Firebase Cloud Messaging (FCM)",
    "Riverpod State Management",
    "Google Fonts",
    "Excel Import & Export",
    "WhatsApp Notifications",
    "English & Urdu Localization",
  ],
  shipmentStatuses: [
    "Booked",
    "In Transit",
    "Reached Karachi Port",
    "Delivered",
  ],
  keyFeatures: [
    "Admin and Customer dashboards with role-based access.",
    "Real-time cargo and container tracking.",
    "Shipment status tracking: Booked, In Transit, Reached Karachi Port, and Delivered.",
    "Firebase Authentication and Firestore database integration.",
    "Push notifications for shipment status updates.",
    "WhatsApp notifications for important shipment updates.",
    "Excel import and export for cargo management.",
    "Search functionality for container numbers and cargo tracking IDs.",
    "English and Urdu language support.",
    "Admin shipment and container management.",
  ],
  gallery: [
    {
      id: "splash",
      title: "Splash Screen",
      caption: "Branded launch screen with official Alhadi Cargo identity.",
      image: splashScreen,
    },
    {
      id: "portals",
      title: "Role-Based Portal Selection",
      caption: "Dedicated entry points for Customer and Management portals.",
      image: portalsScreen,
    },
    {
      id: "dashboard",
      title: "Customer Dashboard",
      caption: "Overview of Bahrain-to-Pakistan shipments and quick tracking access.",
      image: dashboardScreen,
    },
    {
      id: "track",
      title: "Track Shipment",
      caption: "Search by cargo tracking ID or container number with recent lookups.",
      image: trackScreen,
    },
    {
      id: "cargo-details",
      title: "Cargo Details",
      caption: "Route summary, shipment metadata, and carrier information.",
      image: cargoDetailsScreen,
    },
    {
      id: "timeline",
      title: "Live Tracking Timeline",
      caption: "Step-by-step progress from Booked through Karachi Port to Delivered.",
      image: timelineScreen,
    },
    {
      id: "alerts",
      title: "Notifications & Alerts",
      caption: "Real-time shipment status notifications and port clearance updates.",
      image: alertsScreen,
    },
    {
      id: "profile",
      title: "Profile & Localization",
      caption: "User preferences including language switching and theme settings.",
      image: profileScreen,
    },
  ] satisfies GalleryScreen[],
};
