import type { StaticImageData } from "next/image";
import aiSingapore from "../certificate/AI_Singapore.jpg";
import directorsHonourRoll from "../certificate/DHR.jpeg";
import pentaHack from "../certificate/PentaHack.jpeg";
import ambassador2023 from "../certificate/SOCA2023.jpeg";
import ambassador2024 from "../certificate/SOCA2024.jpeg";
import cyberFacilitator from "../certificate/YCEP.jpeg";
import socc20232024 from "../certificate/SOCC_MainCom.jpeg";

type Certificate = {
  title: string;
  issuer: string;
  year: string;
  recognition: string;
  image?: StaticImageData;
};

export const certificateGroups: { title: string; entries: Certificate[] }[] = [
  {
    title: "Technical certifications",
    entries: [
      {
        title: "AI for Industry® — Literacy in AI",
        issuer: "AI Singapore",
        year: "2023",
        recognition: "Certificate of Completion",
        image: aiSingapore,
      },
    ],
  },
  {
    title: "Achievements & recognition",
    entries: [
      {
        title: "Director’s Honour Roll",
        issuer: "Singapore Polytechnic",
        year: "AY 2023–2024",
        recognition: "Certificate of Commendation for academic excellence",
        image: directorsHonourRoll,
      },
      {
        title: "School Ambassador",
        issuer: "Singapore Polytechnic School of Computing",
        year: "2024",
        recognition: "Certificate of Appreciation for outstanding service",
        image: ambassador2024,
      },
      {
        title: "School Ambassador",
        issuer: "Singapore Polytechnic School of Computing",
        year: "2023",
        recognition: "Certificate of Appreciation for outstanding service",
        image: ambassador2023,
      },
      {
        title: "School of Computing Club Management Committee",
        issuer: "Singapore Polytechnic",
        year: "2023–2024",
        recognition: "Elected committee member",
        image: socc20232024,
      },
      {
        title: "Penta Hack",
        issuer: "DSAC, AI Singapore, and Google Cloud",
        year: "2023",
        recognition: "Certificate of Participation",
        image: pentaHack,
      },
      {
        title: "Youth Cyber Exploration Programme",
        issuer: "Cyber Security Agency of Singapore and Singapore Polytechnic",
        year: "2022",
        recognition: "Certificate of Recognition as a student facilitator",
        image: cyberFacilitator,
      },
    ],
  },
];
