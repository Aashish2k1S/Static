import {
    BadgeIndianRupee,
    BusFront,
    FileText,
    GraduationCap,
    Landmark,
    Smartphone,
} from "lucide-react";

export const services = [
    {
        icon: Landmark,
        title: "Banking Services",
        items: [
            "CMS",
            "Business Correspondent",
            "PSU Business Facilitator",
            "Loans",
            "Credit Card",
        ],
    },
    {
        icon: Smartphone,
        title: "Payment Services",
        items: ["Mobile / DTH Recharge", "UPPCL", "Surya Shakti"],
    },
    {
        icon: BusFront,
        title: "Travel & Booking",
        items: ["Trains", "Flights", "Bus"],
    },
    {
        icon: GraduationCap,
        title: "E-Learning",
        items: [
            "NIELIT",
            "EL-Service",
            "Sarkari Pariksha",
            "Physics Wallah",
            "Job Role",
        ],
    },
    {
        icon: FileText,
        title: "E-Governance",
        items: ["ITR Filing", "Aadhaar", "UMANG"],
    },
    {
        icon: BadgeIndianRupee,
        title: "Earn More",
        items: ["Retailer", "Distributor", "Super Distributor"],
    },
];
