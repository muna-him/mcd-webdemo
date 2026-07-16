import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "",
  ssl: { rejectUnauthorized: false },
});
const db = drizzle(pool, { schema });

async function seed() {
  console.log("Seeding database...");

  // Seed Properties
  await db.insert(schema.properties).values([
    {
      title: "Modern 4-Bedroom Luxury Duplex",
      slug: "modern-4-bedroom-luxury-duplex",
      propertyType: "duplex",
      listingStatus: "for_sale",
      propertyId: "MDV-001",
      fullAddress: "15 Independence Layout, Enugu State",
      city: "Enugu",
      state: "Enugu",
      price: "125000000",
      bedrooms: 4,
      bathrooms: 5,
      toilets: 5,
      propertySize: 550,
      features: ["Swimming Pool", "Gated Compound", "24/7 Security", "Parking", "Solar Power"],
      mainImage: "/images/properties/property-01.jpg",
      imageGallery: ["/images/properties/property-01.jpg", "/images/properties/property-02.jpg"],
      description: "Stunning 4-bedroom luxury duplex in Independence Layout featuring modern architecture, spacious rooms, and premium finishes.",
      filterTags: ["luxury", "family-friendly", "investment"],
      featured: 1,
    },
    {
      title: "Enugu Luxury Residences",
      slug: "enugu-luxury-residences",
      propertyType: "apartment",
      listingStatus: "for_sale",
      propertyId: "MDV-002",
      fullAddress: "42 GRA Phase 2, Enugu State",
      city: "Enugu",
      state: "Enugu",
      price: "45000000",
      bedrooms: 3,
      bathrooms: 3,
      toilets: 3,
      propertySize: 280,
      features: ["Elevator", "Gym", "Parking", "24/7 Power", "Security"],
      mainImage: "/images/properties/property-02.jpg",
      description: "Premium apartments in GRA Phase 2 with modern amenities, secure environment, and excellent ROI potential.",
      filterTags: ["apartment", "investment", "family-friendly"],
      featured: 1,
    },
    {
      title: "Prime Commercial Office Complex",
      slug: "prime-commercial-office-complex",
      propertyType: "commercial_property",
      listingStatus: "for_sale",
      propertyId: "MDV-003",
      fullAddress: "Trans-Ekulu, Enugu State",
      city: "Enugu",
      state: "Enugu",
      price: "350000000",
      bathrooms: 12,
      propertySize: 2500,
      features: ["Parking", "Elevator", "Generator", "AC", "Fiber Internet"],
      mainImage: "/images/properties/property-03.jpg",
      description: "Modern commercial office complex ideal for corporate headquarters. Features ample parking and premium infrastructure.",
      filterTags: ["commercial", "investment"],
      featured: 1,
    },
    {
      title: "Presidential Villa with Pool",
      slug: "presidential-villa-with-pool",
      propertyType: "villa",
      listingStatus: "for_sale",
      propertyId: "MDV-004",
      fullAddress: "New Haven Extension, Enugu State",
      city: "Enugu",
      state: "Enugu",
      price: "280000000",
      bedrooms: 5,
      bathrooms: 6,
      toilets: 6,
      propertySize: 1200,
      features: ["Swimming Pool", "Guest House", "Garden", "Smart Home", "CCTV"],
      mainImage: "/images/properties/property-04.jpg",
      description: "Extraordinary presidential villa with private pool, expansive grounds, and luxury finishes throughout.",
      filterTags: ["luxury", "family-friendly"],
      featured: 1,
    },
    {
      title: "Modern 3-Bedroom Bungalow",
      slug: "modern-3-bedroom-bungalow",
      propertyType: "apartment",
      listingStatus: "for_sale",
      propertyId: "MDV-005",
      fullAddress: "Thinkers Corner, Enugu State",
      city: "Enugu",
      state: "Enugu",
      price: "38000000",
      bedrooms: 3,
      bathrooms: 3,
      toilets: 3,
      propertySize: 320,
      features: ["Parking", "Fenced", "Borehole", "POP Ceiling"],
      mainImage: "/images/properties/property-05.jpg",
      description: "Beautifully designed family bungalow in a peaceful neighborhood. Perfect for first-time homeowners.",
      filterTags: ["family-friendly", "affordable"],
      featured: 0,
    },
    {
      title: "Prime Development Land",
      slug: "prime-development-land",
      propertyType: "land",
      listingStatus: "for_sale",
      propertyId: "MDV-006",
      fullAddress: "Emene Industrial Layout, Enugu State",
      city: "Enugu",
      state: "Enugu",
      price: "15000000",
      landSize: 1800,
      features: ["Road Access", "Surveyed", "Dry Land"],
      mainImage: "/images/properties/property-06.jpg",
      description: "Strategically located land perfect for residential or commercial development. Valid documentation included.",
      filterTags: ["investment", "land"],
      featured: 0,
    },
  ]);

  // Seed Blog Posts
  await db.insert(schema.blogPosts).values([
    {
      title: "How to Buy Property in Nigeria from Abroad",
      slug: "buy-property-nigeria-diaspora",
      excerpt: "Complete guide for diaspora investors purchasing property in Nigeria.",
      content: "Buying property in Nigeria while living abroad can seem daunting, but with the right guidance and a trusted partner, it is a straightforward process. This comprehensive guide walks you through every step of purchasing property in Nigeria from overseas. The first step is to clearly define what you are looking for. Are you buying for personal use, rental income, or long-term investment? Each goal requires a different approach. For rental income, focus on high-demand areas like Independence Layout or GRA in Enugu. For personal use, consider proximity to family, work, and amenities. One of the biggest concerns for diaspora buyers is property verification. Always work with a trusted real estate company like Mcdavidson Technologies that provides verified listings with proper documentation. Never send money without confirming the property exists and the seller has legal rights to it.",
      category: "Investment Guide",
      author: "Mcdavidson Editorial",
    },
    {
      title: "Enugu Real Estate Market Outlook 2026",
      slug: "enugu-real-estate-2026",
      excerpt: "An in-depth analysis of the Enugu property market for 2026.",
      content: "The Enugu real estate market continues to show remarkable resilience and growth potential in 2026. As the capital of Enugu State and a major commercial hub in South-East Nigeria, the city offers compelling opportunities for both local and international investors. Property prices in prime locations like Independence Layout, GRA Phase 2, and Trans-Ekulu have appreciated by an average of 15-20% year-over-year. This trend is driven by increased demand from returning Nigerians, growing middle-class homeownership, and infrastructure improvements.",
      category: "Market Analysis",
      author: "Research Team",
    },
    {
      title: "Why Verified Properties Matter",
      slug: "verified-properties-enugu",
      excerpt: "Learn how to protect yourself from property scams.",
      content: "Real estate fraud remains one of the most significant risks facing property buyers in Nigeria. From fake documents to double-selling, the tactics used by fraudsters are sophisticated and constantly evolving. This guide explains why property verification is non-negotiable. The most common scam involves selling land or property that the seller does not actually own. Fraudsters create convincing fake documents and may even have accomplices pose as genuine owners. Always verify ownership at the state Lands Registry before making any payment.",
      category: "Safety Guide",
      author: "Legal Department",
    },
    {
      title: "Top 5 Luxury Residential Estates in Enugu",
      slug: "luxury-homes-enugu",
      excerpt: "A curated list of the most prestigious residential communities.",
      content: "Enugu has emerged as a premier destination for luxury living in Nigeria. The city combines a pleasant climate, relatively low congestion, excellent cuisine, and a growing number of world-class residential developments. Here are the top 5 luxury estates that define upscale living in the Coal City. 1. Independence Layout GRA: The gold standard of Enugu residential living. 2. GRA Phase 2: A modern extension with contemporary architecture. 3. Castle Layout: Known for its castle-inspired architecture. 4. Trans-Ekulu Extension: An emerging luxury zone. 5. New Haven Executive: A carefully planned community.",
      category: "Lifestyle",
      author: "Editorial Team",
    },
    {
      title: "Affordable Housing in Enugu",
      slug: "affordable-housing-enugu",
      excerpt: "Finding quality homes within your budget.",
      content: "Finding an affordable home that does not compromise on quality is one of the biggest challenges for property buyers in Enugu. This guide will help you navigate the market and find the best value for your budget. The key to affordable housing is location flexibility. While prime areas like Independence Layout command premium prices, emerging neighborhoods offer significantly better value. Areas like Emene, Uwani extension, Achara Layout, and parts of Abakpa-Nike have seen rapid development while remaining affordable.",
      category: "Buying Guide",
      author: "Research Team",
    },
    {
      title: "Land Investment in Nigeria: Why Now",
      slug: "land-investment-nigeria",
      excerpt: "Why land remains one of the best investment vehicles.",
      content: "Land has consistently been one of the best-performing asset classes in Nigeria, with prime locations appreciating by 20-50% annually. In this guide, we explain why land investment makes sense and how to choose the right plots. Unlike developed properties, land requires minimal maintenance, has no depreciation, and appreciates based on location and infrastructure development around it. A plot bought for 5 million today could be worth 15-25 million in 3-5 years in a growth area.",
      category: "Investment Guide",
      author: "Investment Team",
    },
  ]);

  // Seed Testimonials
  await db.insert(schema.testimonials).values([
    { name: "Dr. Chinedu Okonkwo", role: "Medical Doctor", content: "I bought my family home in Independence Layout while still in the US. Mcdavidson made the entire process seamless — from virtual tours to document verification and final handover. The team was professional, transparent, and always available to answer my questions. I highly recommend them to any diaspora Nigerian looking to invest at home.", rating: 5, featured: 1 },
    { name: "Mrs. Ngozi Eze", role: "Business Owner", content: "We have worked with Mcdavidson Technologies on three projects now — two residential buildings and one commercial property. Their attention to detail, quality of work, and commitment to timelines is unmatched in Enugu. They deliver exactly what they promise.", rating: 5, featured: 1 },
    { name: "Chief Emmanuel Nwosu", role: "Retired Banker", content: "After years of dealing with unreliable contractors, finding Mcdavidson was a breath of fresh air. They built my retirement home in New Haven with such professionalism and care. The finished product exceeded my expectations in every way.", rating: 5, featured: 1 },
    { name: "Adaobi Mba", role: "Software Engineer", content: "As someone living abroad, I was nervous about buying property in Nigeria. Mcdavidson held my hand through every step. They provided video tours, verified all documents, and even helped me find tenants after purchase. My investment has already appreciated 30% in two years.", rating: 5, featured: 1 },
    { name: "Engr. Peter Adeyemi", role: "Civil Engineer", content: "I am an engineer myself, so I am very particular about construction quality. Mcdavidson's work on our office complex in Trans-Ekulu was exceptional — from the foundation work to the finishing. They used quality materials and the structural integrity is top-notch.", rating: 5, featured: 0 },
    { name: "Mrs. Grace Udeh", role: "Teacher", content: "We bought our 3-bedroom bungalow through Mcdavidson and the experience was wonderful. The staff was patient, answered all our questions, and never pressured us. They helped us find a home that fit our budget perfectly. Thank you, Mcdavidson!", rating: 5, featured: 0 },
    { name: "Dr. Ifeanyi Onuoha", role: "Pharmacist", content: "I purchased land in Emene through Mcdavidson while in Canada. The entire transaction was handled professionally. They sent me videos, survey documents, and kept me updated at every stage. The land has already doubled in value. Best investment decision I have made.", rating: 5, featured: 0 },
    { name: "Barr. Nkechi Okafor", role: "Legal Practitioner", content: "As a lawyer, I scrutinize every detail in property transactions. Mcdavidson's documentation was impeccable — all titles verified, all paperwork in order. They made what could have been a complex transaction completely stress-free. Highly professional team.", rating: 5, featured: 0 },
  ]);

  // Seed FAQs
  await db.insert(schema.faqs).values([
    { question: "What services does Mcdavidson Technologies offer?", answer: "We offer construction, real estate development, painting, chemical manufacturing, consultancy, general contracting, agriculture, training, facility management, and logistics.", category: "General", order: 1 },
    { question: "How long has Mcdavidson Technologies been in business?", answer: "Mcdavidson Technologies Limited was founded in 2007 and has been serving clients across Enugu, Abuja, and Lagos for over 17 years.", category: "General", order: 2 },
    { question: "Where are your offices located?", answer: "Our main office is at 38/39 Ozormichael Drive, Independence Layout, Enugu State. We also have operations in Abuja and Lagos.", category: "General", order: 3 },
    { question: "How do I know the properties on your website are genuine?", answer: "Every property listed on our platform undergoes rigorous verification. We confirm ownership, check for encumbrances, verify survey plans, and ensure all documentation is authentic before listing.", category: "Buying Property", order: 1 },
    { question: "Can I buy property if I live abroad?", answer: "Absolutely. We specialize in helping diaspora clients purchase property in Nigeria. We offer virtual tours, document verification services, and can handle the entire process on your behalf with proper power of attorney.", category: "Buying Property", order: 2 },
    { question: "What documents do I need to buy a property?", answer: "You will need a valid ID (international passport, driver's license, or national ID), proof of address, and funds for purchase. We handle all property-related documentation including deed of assignment, survey plan, and certificate of occupancy.", category: "Buying Property", order: 3 },
    { question: "Do you offer payment plans?", answer: "Yes, we offer flexible payment plans for many of our properties. Terms vary by property, so please contact our sales team to discuss options that work for your budget.", category: "Buying Property", order: 4 },
    { question: "How often are your property listings updated?", answer: "Our listings are updated in real-time. Properties that are sold or rented are removed immediately, and new listings are added as soon as they become available.", category: "Property Listings", order: 1 },
    { question: "Can I list my property with Mcdavidson Technologies?", answer: "Yes, we welcome property owners who want to sell or rent their properties. Contact us to discuss listing options and our marketing approach.", category: "Property Listings", order: 2 },
    { question: "Do you handle construction projects?", answer: "Yes, construction is one of our core services. We handle residential, commercial, and industrial construction projects from foundation to finishing.", category: "Construction", order: 1 },
    { question: "How long does a typical construction project take?", answer: "Project timelines vary based on scope and complexity. A standard 4-bedroom duplex typically takes 8-12 months, while larger commercial projects may take 18-24 months.", category: "Construction", order: 2 },
    { question: "What support do you offer after I purchase a property?", answer: "We provide comprehensive after-sales support including property management, maintenance services, tenant sourcing, and documentation assistance.", category: "After-Sales", order: 1 },
  ]);

  // Seed Jobs
  await db.insert(schema.jobs).values([
    {
      title: "Senior Real Estate Sales Executive",
      slug: "senior-sales-executive",
      department: "Sales",
      location: "Enugu, Enugu State",
      type: "full_time",
      description: "We are seeking an experienced Real Estate Sales Executive to drive property sales and build lasting client relationships. You will be responsible for generating leads, conducting property viewings, negotiating deals, and ensuring customer satisfaction.",
      requirements: ["Minimum 3 years experience in real estate sales", "Strong network in Enugu and surrounding areas", "Excellent communication and negotiation skills", "Bachelor's degree in Marketing, Business, or related field", "Proven track record of meeting sales targets"],
      responsibilities: ["Generate and follow up on sales leads", "Conduct property viewings and inspections", "Negotiate prices and close deals", "Build and maintain client relationships", "Prepare sales reports and forecasts"],
    },
    {
      title: "Construction Project Manager",
      slug: "project-manager",
      department: "Construction",
      location: "Enugu, Enugu State",
      type: "full_time",
      description: "Lead and oversee construction projects from planning to completion, ensuring quality, timelines, and budget adherence.",
      requirements: ["Degree in Civil Engineering, Building Technology, or related field", "5+ years experience managing construction projects", "Proficiency in project management software", "Strong leadership and team management skills", "COREN registration preferred"],
      responsibilities: ["Plan and coordinate construction activities", "Manage project budgets and timelines", "Supervise contractors and subcontractors", "Ensure quality and safety standards", "Report progress to stakeholders"],
    },
    {
      title: "Property Marketing Specialist",
      slug: "property-marketing-specialist",
      department: "Marketing",
      location: "Enugu, Enugu State",
      type: "full_time",
      description: "Develop and execute marketing strategies to promote our properties and services across digital and traditional channels.",
      requirements: ["Bachelor's degree in Marketing, Communications, or related field", "2+ years experience in digital marketing", "Experience with social media marketing and content creation", "Knowledge of the Nigerian real estate market", "Creative thinking and strong writing skills"],
      responsibilities: ["Create marketing campaigns for properties", "Manage social media accounts", "Produce content for blog and newsletter", "Analyze marketing performance metrics", "Collaborate with sales team on promotions"],
    },
    {
      title: "Facility Manager",
      slug: "facility-manager",
      department: "Operations",
      location: "Enugu, Enugu State",
      type: "full_time",
      description: "Manage the maintenance and operations of multiple properties, ensuring optimal conditions for tenants and owners.",
      requirements: ["Degree in Estate Management, Building Tech, or related field", "3+ years experience in facility management", "Knowledge of building systems and maintenance protocols", "Strong organizational and problem-solving skills", "Ability to manage multiple sites simultaneously"],
      responsibilities: ["Oversee routine maintenance and repairs", "Manage vendor and contractor relationships", "Ensure compliance with safety regulations", "Handle tenant complaints and requests", "Prepare maintenance budgets and reports"],
    },
    {
      title: "Account Officer",
      slug: "account-officer",
      department: "Finance",
      location: "Enugu, Enugu State",
      type: "full_time",
      description: "Handle financial transactions, client accounts, and ensure accurate financial record-keeping for all property dealings.",
      requirements: ["Bachelor's degree in Accounting, Finance, or related field", "2+ years accounting experience", "Proficiency in accounting software (Sage, QuickBooks)", "Attention to detail and high integrity", "Professional certification (ICAN/ACCA) is a plus"],
      responsibilities: ["Process property transactions and payments", "Maintain accurate financial records", "Reconcile bank statements", "Prepare financial reports", "Assist with audits"],
    },
    {
      title: "Graduate Architect (Intern)",
      slug: "intern-architect",
      department: "Design",
      location: "Enugu, Enugu State",
      type: "internship",
      description: "A 6-month internship opportunity for recent architecture graduates to gain hands-on experience in residential and commercial design.",
      requirements: ["Bachelor's or Master's degree in Architecture", "Proficiency in AutoCAD, SketchUp, and Revit", "Strong design portfolio", "Willingness to learn and take direction", "Recent graduate (2024-2026) preferred"],
      responsibilities: ["Assist in creating architectural drawings", "Participate in design brainstorming sessions", "Prepare presentation materials", "Conduct site visits and take measurements", "Support senior architects on projects"],
    },
  ]);

  console.log("Database seeded successfully!");
  await pool.end();
}

seed().catch((err) => {
  console.error("Seed error:", err);
  pool.end();
  process.exit(1);
});
