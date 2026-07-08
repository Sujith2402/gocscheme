import { collection, writeBatch, doc } from 'firebase/firestore';
import { db } from '../services/firebase';

const schemes = [
    // Agriculture
    {
        name: "PM Kisan Samman Nidhi",
        description: "Direct income support of ₹6,000 per year to farmer families across India. The amount is paid in three equal installments of ₹2,000 each every four months.",
        category: "Agriculture",
        benefits: "Financial assistance of ₹6,000 per annum per family.",
        ageRange: { min: 18, max: 100 },
        incomeRange: { min: 0, max: 2000000 },
        targetGenders: ["All"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Aadhaar Card", "Land Ownership Documents", "Bank Account Details"],
        applicationProcess: "Farmers can apply online through the PM-KISAN portal or visit the nearest Common Service Center (CSC).",
        officialLink: "https://pmkisan.gov.in/",
        status: "active",
        views: 0
    },
    {
        name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
        description: "Crop insurance scheme that provides financial support to farmers suffering crop loss/damage arising out of unforeseen events.",
        category: "Agriculture",
        benefits: "Insurance coverage against crop failure, stabilization of income.",
        ageRange: { min: 18, max: 100 },
        incomeRange: { min: 0, max: 5000000 },
        targetGenders: ["All"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Aadhaar Card", "Land Record", "Bank Passbook", "Sowing Certificate"],
        applicationProcess: "Apply online at PMFBY portal or through banks/insurance companies.",
        officialLink: "https://pmfby.gov.in/",
        status: "active",
        views: 0
    },

    // Education
    {
        name: "Pre-Matric Scholarship for SC Students",
        description: "Financial assistance to parents of SC children for education in pre-matric classes (Iconly Class 9 and 10).",
        category: "Education",
        benefits: "Monthly allowance and annual ad-hoc grant.",
        ageRange: { min: 12, max: 18 },
        incomeRange: { min: 0, max: 250000 },
        targetGenders: ["All"],
        targetCategories: ["SC"],
        targetStates: ["All"],
        documents: ["Caste Certificate", "Income Certificate", "Aadhaar Card", "School Certificate"],
        applicationProcess: "Apply through the National Scholarship Portal (NSP).",
        officialLink: "https://scholarships.gov.in/",
        status: "active",
        views: 0
    },
    {
        name: "Post-Matric Scholarship for OBC Students",
        description: "Provides financial assistance to OBC students studying at post-matriculation or post-secondary stage to enable them to complete their education.",
        category: "Education",
        benefits: "Maintenance allowance, reader charges for blind students, study tour charges, thesis typing/printing charges.",
        ageRange: { min: 16, max: 35 },
        incomeRange: { min: 0, max: 250000 },
        targetGenders: ["All"],
        targetCategories: ["OBC"],
        targetStates: ["All"],
        documents: ["Caste Certificate", "Income Certificate", "Mark Sheets", "Aadhaar Card"],
        applicationProcess: "Apply via National Scholarship Portal or respective State Scholarship Portals.",
        officialLink: "https://scholarships.gov.in/",
        status: "active",
        views: 0
    },

    // Women
    {
        name: "Sukanya Samriddhi Yojana",
        description: "A small deposit scheme for the girl child launched as a part of the 'Beti Bachao Beti Padhao' campaign.",
        category: "Women",
        benefits: "High interest rate (currently 8.2%), tax benefits under 80C, maturity amount tax-free.",
        ageRange: { min: 0, max: 10 },
        incomeRange: { min: 0, max: 10000000 },
        targetGenders: ["Female"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Birth Certificate of Girl Child", "ID Proof of Parent", "Address Proof"],
        applicationProcess: "Open an account at any Post Office or authorized commercial bank.",
        officialLink: "https://www.indiapost.gov.in/Financial/Pages/Content/Sukanya-Samriddhi-Account.aspx",
        status: "active",
        views: 0
    },
    {
        name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
        description: "Maternity benefit program taking care of the health and nutrition of pregnant and lactating women.",
        category: "Women",
        benefits: "Cash incentive of ₹5,000 in three installments.",
        ageRange: { min: 19, max: 45 },
        incomeRange: { min: 0, max: 500000 },
        targetGenders: ["Female"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Aadhaar Card", "MCP Card", "Bank Account Details"],
        applicationProcess: "Register at Anganwadi Centre or approved health facility, or online via PMMVY CAS.",
        officialLink: "https://wcd.nic.in/schemes/pradhan-mantri-matru-vandana-yojana",
        status: "active",
        views: 0
    },

    // Health
    {
        name: "Ayushman Bharat - PMJAY",
        description: "World's largest government-funded healthcare program targeting over 50 crore beneficiaries.",
        category: "Health",
        benefits: "Sovers up to ₹5 lakhs per family per year for secondary and tertiary care hospitalization.",
        ageRange: { min: 0, max: 100 },
        incomeRange: { min: 0, max: 300000 },
        targetGenders: ["All"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Age & Identity Proof (Aadhaar/PAN)", "Income Certificate", "Caste Certificate (if applicable)"],
        applicationProcess: "Check eligibility on PMJAY portal, get Golden Card from CSC or empanelled hospitals.",
        officialLink: "https://pmjay.gov.in/",
        status: "active",
        views: 0
    },

    // Employment
    {
        name: "Prime Minister's Employment Generation Programme (PMEGP)",
        description: "Credit-linked subsidy programme aiming to generate employment opportunities by establishing micro-enterprises in non-farm sector.",
        category: "Employment",
        benefits: "Subsidy up to 35% of project cost, bank loan for remaining amount.",
        ageRange: { min: 18, max: 100 },
        incomeRange: { min: 0, max: 10000000 },
        targetGenders: ["All"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Project Report", "Caste Certificate", "Aadhaar Card", "Education Certificate"],
        applicationProcess: "Apply online through KVIC PMEGP e-portal.",
        officialLink: "https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp",
        status: "active",
        views: 0
    },
    {
        name: "MGNREGA",
        description: "Mahatma Gandhi National Rural Employment Guarantee Act guarantees 100 days of wage-employment in a financial year to a rural household.",
        category: "Employment",
        benefits: "Guaranteed 100 days of wage employment in a year.",
        ageRange: { min: 18, max: 60 },
        incomeRange: { min: 0, max: 100000 },
        targetGenders: ["All"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Ration Card", "Aadhaar Card", "Bank Account Details"],
        applicationProcess: "Apply at the local Gram Panchayat.",
        officialLink: "https://nrega.nic.in/",
        status: "active",
        views: 0
    },

    // Housing
    {
        name: "Pradhan Mantri Awas Yojana (Urban)",
        description: "Ensures a pucca house to all eligible urban households.",
        category: "Housing",
        benefits: "Interest subsidy on home loans (CLSS) up to ₹2.67 lakhs.",
        ageRange: { min: 18, max: 70 },
        incomeRange: { min: 0, max: 1800000 },
        targetGenders: ["All"],
        targetCategories: ["All"],
        targetStates: ["All"],
        documents: ["Income Proof", "Identity Proof", "Address Proof", "Property Papers"],
        applicationProcess: "Apply online via PMAY-MIS portal or through CSC.",
        officialLink: "https://pmaymis.gov.in/",
        status: "active",
        views: 0
    },

    // Karnataka State Schemes
    {
        name: "Karnataka Vidyasiri Scholarship",
        description: "Financial assistance to SC/ST/OBC students of Karnataka for post-matric education.",
        category: "Education",
        benefits: "Scholarship amount varies based on course and hosteller/day-scholar status.",
        ageRange: { min: 16, max: 30 },
        incomeRange: { min: 0, max: 250000 },
        targetGenders: ["All"],
        targetCategories: ["SC", "ST", "OBC"],
        targetStates: ["Karnataka"],
        documents: ["Income & Caste Certificate", "Bonafide Certificate", "Mark Sheets"],
        applicationProcess: "Apply through SSP (State Scholarship Portal) Karnataka.",
        officialLink: "https://ssp.karnataka.gov.in/",
        status: "active",
        views: 0
    },
    {
        name: "Gruha Lakshmi Scheme",
        description: "Karnataka government scheme providing financial aid to women heads of households.",
        category: "Women",
        benefits: "₹2,000 monthly financial assistance.",
        ageRange: { min: 18, max: 100 },
        incomeRange: { min: 0, max: 10000000 }, // Generally for APL/BPL/Antyodaya cards
        targetGenders: ["Female"],
        targetCategories: ["All"],
        targetStates: ["Karnataka"],
        documents: ["Aadhaar Card", "Ration Card (APL/BPL/Antyodaya)", "Bank Account linked to Aadhaar"],
        applicationProcess: "Register at Karnataka One, Grama One, or Bangalore One centers.",
        officialLink: "https://sevasindhu.karnataka.gov.in/",
        status: "active",
        views: 0
    },

    // Maharashtra State Schemes
    {
        name: "Jyotirao Phule Shetkari Karjmukti Yojana",
        description: "Loan waiver scheme for farmers in Maharashtra.",
        category: "Agriculture",
        benefits: "Loan waiver up to ₹2 lakhs.",
        ageRange: { min: 18, max: 100 },
        incomeRange: { min: 0, max: 500000 },
        targetGenders: ["All"],
        targetCategories: ["All"],
        targetStates: ["Maharashtra"],
        documents: ["Aadhaar Card", "Bank Passbook", "Loan Details"],
        applicationProcess: "Farmers need to visit their bank branch or CSC with Aadhaar.",
        officialLink: "https://mjpsky.maharashtra.gov.in/",
        status: "active",
        views: 0
    }
];

export const seedSchemes = async () => {
    try {
        const batch = writeBatch(db);
        schemes.forEach((scheme) => {
            const newRef = doc(collection(db, "schemes"));
            batch.set(newRef, {
                ...scheme,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
        });
        await batch.commit();
        console.log("Schemes seeded successfully!");
        return true;
    } catch (error) {
        console.error("Error seeding schemes:", error);
        return false;
    }
};
