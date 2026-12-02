// API Configuration
export const API_BASE_URL = "https://services.leadconnectorhq.com";
export const BOOKING_API_BASE_URL = "https://backend.leadconnectorhq.com";
export const BOOKING_API_VERSION = "2021-04-15";

// North Shore Smiles Configuration
export const DENTIQUE_CONFIG = {
  GHL_API_KEY: import.meta.env.VITE_DENTIQUE_GHL_API_KEY,
  LOCATION_ID: import.meta.env.VITE_DENTIQUE_LOCATION_ID,
  BOOKING_LOCATION_ID: import.meta.env.VITE_DENTIQUE_BOOKING_LOCATION_ID,
  TIMEZONE: import.meta.env.VITE_DENTIQUE_TIMEZONE,
  COMPANY_NAME: import.meta.env.VITE_DENTIQUE_COMPANY_NAME,
  WEBSITE_URL: import.meta.env.VITE_DENTIQUE_WEBSITE_URL,
  PIPELINE_ID: import.meta.env.VITE_DENTIQUE_PIPELINE_ID,
  PIPELINE_STAGE_ID: import.meta.env.VITE_DENTIQUE_PIPELINE_STAGE_ID,
};

// Export AUTH_TOKEN for ghlApi.ts compatibility
export const AUTH_TOKEN = DENTIQUE_CONFIG.GHL_API_KEY;
export const LOCATION_ID = DENTIQUE_CONFIG.LOCATION_ID;
export const CALENDAR_ID = DENTIQUE_CONFIG.LOCATION_ID;
export const BOOKING_TIMEZONE = DENTIQUE_CONFIG.TIMEZONE;
export const BOOKING_LOCATION_ID = DENTIQUE_CONFIG.BOOKING_LOCATION_ID;
export const PIPELINE_ID = DENTIQUE_CONFIG.PIPELINE_ID;
export const PIPELINE_STAGE_ID = DENTIQUE_CONFIG.PIPELINE_STAGE_ID;
export const FORM_ID = "6ctKBR5jt0EeMl1fPicg";

// Smile Deals service IDs for deal-specific appointment types
export const SMILE_DEALS_SERVICE_IDS = [
  "69d428abaad381fb3766bab5", // Invisalign Consultation
  "69d4294d07d70d2fdaa251af", // ZOOM Whitening Exam
  "69d429bb4226b7564e8604cd", // Exam & Clean (new patient)
  "69d42a41e9e57949b3fc5552", // Exam & Clean (current patient)
  "69d42b5ceb881b437f7777cc", // General Dental Visit
  "69d4255d098a7a7a16a55482", // Dental Implant Consultation
  "69d42aa2597a0152c5f5370d", // Emergency Visit
  "69d42bce597a01e388f58f60", // Options for Treatment (instead of Sedation)
];

// Smile Deals service mapping for API calls (uses API service names)
export const SMILE_DEALS_SERVICE_MAP: Record<string, string> = {
  "Cosmetic Consultation": "69d42510d2fce46f38f19e91",
  "Crowns / Veneers Consultation": "69d428595a0720ef9943ea2c",
  "Invisalign Consultation": "69d428abaad381fb3766bab5",
  "Dental Implant Consultation": "69d4255d098a7a7a16a55482",
  "Exam & Clean (new patient)": "69d429bb4226b7564e8604cd",
  "Exam & Clean (current patient)": "69d42a41e9e57949b3fc5552",
  "General Dental Visit": "69d42b5ceb881b437f7777cc",
  "Emergency Visit": "69d42aa2597a0152c5f5370d",
  "ZOOM Whitening Exam": "69d4294d07d70d2fdaa251af",
  "Options for Treatment": "69d42bce597a01e388f58f60",
  // Renamed reason-for-appointment option labels (same underlying services)
  "Check Up / Cleaning": "69d429bb4226b7564e8604cd",
  "Smile Makeover Consultation": "69d42bce597a01e388f58f60",
  "Cosmetic Dentistry Consultation": "69d42510d2fce46f38f19e91",
};

// Legacy calendar and user ID exports for compatibility
export const CALENDAR_ID_KEVIN = "";
export const CALENDAR_ID_BECKY = "";
export const USER_ID_KEVIN = "";
export const USER_ID_BECKY = "";

// Service display label to API name mapping - updated to match new service structure
export const SERVICE_LABEL_TO_API_NAME: Record<string, string> = {
  "Cosmetics (brighten, shape or enhance teeth)": "Cosmetic Consultation",
  "General (fillings, dentures, gum issues, other)": "General Dental Visit",
  "Crowns/Veneers (restore teeth in one visit)": "Crowns / Veneers Consultation",
  "Invisalign (adults, teens or kids)": "Invisalign Consultation",
  "Dental Implants (single, multiple or all-on-4)": "Dental Implant Consultation",
  "Exam & Clean (new patient)": "Exam & Clean (new patient)",
  "Exam & Clean (existing patient)": "Exam & Clean (existing patient)",
  "Tooth Whitening (in office or home)": "ZOOM Whitening Exam",
  "Options for Treatment / Other": "Options for Treatment",
  "Emergency (toothache, trauma, other)": "Emergency Visit",
  // Reason for Appointment labels
  "Dental Emergency": "Emergency Visit",
  "General Dental Concern": "General Dental Visit",
  // Direct API names mapping (for reverse/direct lookups)
  "Cosmetic Consultation": "Cosmetic Consultation",
  "General Dental Visit": "General Dental Visit",
  "Crowns / Veneers Consultation": "Crowns / Veneers Consultation",
  "ZOOM Whitening Exam": "ZOOM Whitening Exam",
  "Options for Treatment": "Options for Treatment",
  "Emergency Visit": "Emergency Visit",
  "Exam & Clean (current patient)": "Exam & Clean (existing patient)",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "Exam & Clean (new patient)",
  "Smile Makeover Consultation": "Options for Treatment",
  "Cosmetic Dentistry Consultation": "Cosmetic Consultation",
};

// Reverse mapping: API name to display label
export const SERVICE_API_NAME_TO_LABEL: Record<string, string> = Object.fromEntries(
  Object.entries(SERVICE_LABEL_TO_API_NAME).map(([label, apiName]) => [apiName, label])
);

// Service category IDs for filtering (all relevant categories)
export const SERVICE_CATEGORY_IDS = [
  "6ac2ff8db6f0aa946599f3f6", // General & Emergencies Dentistry
  "6adedc43c9e63ab8133cd986", // Cosmetics & Restorative Dentistry
  "6adfcd17e2a96be64b9e69e5", // Orthodontic Treatment (Invisalign)
  "6adfce8941e35ee394366cd1", // Dental Implants / All-on-4
];

// Reason for Appointment options - categorized into POPULAR and COMMON
export const REASON_FOR_APPOINTMENT_OPTIONS = [
  "------- POPULAR REASONS -------",
  "Check Up / Cleaning",
  "Invisalign Consultation",
  "Dental Emergency",
  "General Dental Concern",
  "Cosmetic Dentistry Consultation",
  "Dental Implant Consultation",
  "------- COMMON REASONS --------",
  "Crowns / Veneers Consultation",
  "Tooth Whitening (in office or home)",
  "Smile Makeover Consultation",
];

// Mapping from UI display labels to GHL "Reason for Visit" picklist values
// GHL Field ID: 71C56X17dTWMOQgcOX7T (contact.reason_for_visit)
export const REASON_FOR_VISIT_TO_GHL_MAPPING: Record<string, string> = {
  "Cosmetics (brighten, shape or enhance teeth)": "Cosmetics / Smile Makeover Consultation",
  "Crowns/Veneers (restore teeth in one visit)": "Porcelain Veneers / Crowns",
  "Invisalign (adults, teens or kids)": "Invisalign Consultation",
  "Tooth Whitening (in office or home)": "Teeth Whitening",
  "Dental Implants (single, multiple or all-on-4)": "Dental Implants Consultation",
  "General (fillings, dentures, gum issues, other)": "General Dental Concern",
  "Exam & Clean (new patient)": "Dental Check Up & Cleaning",
  "Exam & Clean (existing patient)": "Dental Check Up & Cleaning",
  "Emergency (toothache, trauma, other)": "Dental Emergency",
  // Direct picklist value pass-through (for reverse/direct lookups)
  "Dental Emergency": "Dental Emergency",
  "General Dental Concern": "General Dental Concern",
  "Dental Check Up & Cleaning": "Dental Check Up & Cleaning",
  "Cosmetics / Smile Makeover Consultation": "Cosmetics / Smile Makeover Consultation",
  "Dental Implants Consultation": "Dental Implants Consultation",
  "Invisalign Consultation": "Invisalign Consultation",
  "Teeth Whitening": "Teeth Whitening",
  "Porcelain Veneers / Crowns": "Porcelain Veneers / Crowns",
  "Options for Treatment": "Options for Treatment",
  // New mapping for REASON_FOR_APPOINTMENT_OPTIONS
  "------- POPULAR REASONS -------": "------- POPULAR REASONS -------",
  "Emergency Visit": "Dental Emergency",
  "General Dental Visit": "General Dental Concern",
  "Cosmetic Consultation": "Cosmetics / Smile Makeover Consultation",
  "Dental Implant Consultation": "Dental Implants Consultation",
  "Crowns / Veneers Consultation": "Porcelain Veneers / Crowns",
  "------- COMMON REASONS --------": "------- COMMON REASONS --------",
  "ZOOM Whitening Exam": "Teeth Whitening",
  "Smile Makeover": "Options for Treatment",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "Dental Check Up & Cleaning",
  "Smile Makeover Consultation": "Options for Treatment",
  "Cosmetic Dentistry Consultation": "Cosmetics / Smile Makeover Consultation",
};

export const REASON_FOR_APPOINTMENT_TO_GHL_MAPPING: Record<string, string> = {
  "Invisalign Consultation": "Invisalign Consultation",
  "Dental Emergency": "Dental Emergency",
  "General Dental Concern": "General Dental Concern",
  "Cosmetic Consultation": "Cosmetic Consultation",
  // "Dental Implant Consultation" is not currently an option on the GHL
  // "Reason for Appointment" field, so use the closest valid option.
  "Dental Implant Consultation": "General Dental Concern",
  "Crowns / Veneers Consultation": "Crowns / Veneers Consultation",
  "Exam & Clean (new patient)": "Exam & Clean (new patient)",
  "Exam & Clean (existing patient)": "Exam & Clean (existing patient)",
  "Tooth Whitening (in office or home)": "Tooth Whitening (in office or home)",
  "Options for Treatment": "Options for Treatment",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "Exam & Clean (new patient)",
  "Smile Makeover Consultation": "Options for Treatment",
  "Cosmetic Dentistry Consultation": "Cosmetic Consultation",
};

// Providers — master list with real API staff IDs and photos
export const FIRST_AVAILABLE_PROVIDER = "First Available Provider";
export const APPLECROSS_PROVIDERS = [
  {
    id: "TuBfz07nKmhXGMP6BVS0",
    name: "Dr. Camelia Furlan",
    profilePhoto: "https://msgsndr-private.storage.googleapis.com/user/TuBfz07nKmhXGMP6BVS0/profile/94dd3af7-8169-4d23-98cf-84d2f4f0a8af.png",
  },
  {
    id: "6tSGIHNDFIPaHOcfq9Qj",
    name: "Dr Tashmita Dhiman",
    profilePhoto: "https://msgsndr-private.storage.googleapis.com/user/6tSGIHNDFIPaHOcfq9Qj/profile/3e101bb6-9bd5-4118-8b4f-6c12062514fe.jpg",
  },
  {
    id: "khSGB4sT9WfjQ8up4eCa",
    name: "Dr Andre Paceli",
    profilePhoto: "https://msgsndr-private.storage.googleapis.com/user/khSGB4sT9WfjQ8up4eCa/profile/81d5d42e-000a-47d4-9153-4ae0c341f7ab.jpg",
  },
];

// Service of Interest mapping - maps reason for visit to the GHL
// "Service of Interest" picklist (contact.service_of_interest)
export const SERVICE_OF_INTEREST_MAP: Record<string, string> = {
  "Invisalign (adults, teens or kids)": "Invisalign (Clear Aligners)",
  "Tooth Whitening (in office or home)": "Tooth Whitening (in office or home)",
  "Exam & Clean (new patient)": "Check Up & Clean",
  "Exam & Clean (existing patient)": "Check Up & Clean",
  "General (fillings, dentures, gum issues, other)": "General Dental Concern",
  "Dental Implants (single, multiple or all-on-4)": "Dental Implants (single or multiple)",
  "Emergency (toothache, trauma, other)": "Dental Emergency",
  "Options for Treatment / Other": "Not sure - looking for professional advice",
  "Cosmetics (brighten, shape or enhance teeth)": "Cosmetics / Smile Makeover",
  "Crowns/Veneers (restore teeth in one visit)": "Porcelain Veneers / Crowns",
  // REASON_FOR_APPOINTMENT_OPTIONS
  "Invisalign Consultation": "Invisalign (Clear Aligners)",
  "Dental Emergency": "Dental Emergency",
  "General Dental Concern": "General Dental Concern",
  "Cosmetic Consultation": "Cosmetics / Smile Makeover",
  "Dental Implant Consultation": "Dental Implants (single or multiple)",
  "Crowns / Veneers Consultation": "Porcelain Veneers / Crowns",
  "Options for Treatment": "Not sure - looking for professional advice",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "Check Up & Clean",
  "Smile Makeover Consultation": "Not sure - looking for professional advice",
  "Cosmetic Dentistry Consultation": "Cosmetics / Smile Makeover",
};

// Legacy "Service" picklist mapping (contact.service)
export const SERVICE_OLD_MAP: Record<string, string> = {
  "Invisalign Consultation": "Invisalign",
  "Dental Emergency": "General Dental Concern",
  "General Dental Concern": "General Dental Concern",
  "Cosmetic Consultation": "Cosmetics",
  "Dental Implant Consultation": "Dental Implants",
  "Crowns / Veneers Consultation": "Smile Makeover",
  "Exam & Clean (new patient)": "Check Up & Clean",
  "Exam & Clean (existing patient)": "Check Up & Clean",
  "Tooth Whitening (in office or home)": "ZOOM Whitening",
  "Options for Treatment": "Options for Treatment",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "Check Up & Clean",
  "Smile Makeover Consultation": "Options for Treatment",
  "Cosmetic Dentistry Consultation": "Cosmetics",
};

// Visit Type picklist mapping - maps display names to API picklist values (Dr. Furlan specific)
export const VISIT_TYPE_PICKLIST_MAPPING: Record<string, string> = {
  "Cosmetics (brighten, shape or enhance teeth)": "Cosmetic Consultation",
  "General (fillings, dentures, gum issues, other)": "General Dental Visit",
  "Crowns/Veneers (restore teeth in one visit)": "Crowns / Veneers Consultation",
  "Invisalign (adults, teens or kids)": "Invisalign Consultation",
  "Dental Implants (single, multiple or all-on-4)": "Dental Implant Consultation",
  "Exam & Clean (new patient)": "Exam & Clean (new patient)",
  "Exam & Clean (existing patient)": "Exam & Clean (existing patient)",
  "Tooth Whitening (in office or home)": "ZOOM Whitening Exam",
  "Options for Treatment / Other": "Options for Treatment",
  "Emergency (toothache, trauma, other)": "Emergency Visit",
  // REASON_FOR_APPOINTMENT_OPTIONS
  "Invisalign Consultation": "Invisalign Consultation",
  "Dental Emergency": "Emergency Visit",
  "General Dental Concern": "General Dental Visit",
  "Cosmetic Consultation": "Cosmetic Consultation",
  "Dental Implant Consultation": "Dental Implant Consultation",
  "Crowns / Veneers Consultation": "Crowns / Veneers Consultation",
  "Options for Treatment": "Smile Makeover",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "Exam & Clean (new patient)",
  "Smile Makeover Consultation": "Smile Makeover",
  "Cosmetic Dentistry Consultation": "Cosmetic Consultation",
};

// Legacy "Visit Type (old)" picklist mapping (contact.visit_type)
export const VISIT_TYPE_OLD_MAPPING: Record<string, string> = {
  "Invisalign Consultation": "Invisalign Consultation",
  "Dental Emergency": "Emergency Visit",
  "General Dental Concern": "General Dental Visit",
  "Cosmetic Consultation": "Cosmetics",
  "Dental Implant Consultation": "Implant Consultation",
  "Crowns / Veneers Consultation": "Veneers Consultation",
  "Exam & Clean (new patient)": "Exam & Clean (new patient)",
  "Exam & Clean (existing patient)": "Exam & Clean (current patient)",
  "Tooth Whitening (in office or home)": "ZOOM Whitening",
  "Options for Treatment": "Other Service",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "Exam & Clean (new patient)",
  "Smile Makeover Consultation": "Other Service",
  "Cosmetic Dentistry Consultation": "Cosmetics",
};

// Legacy exports for compatibility
export const providers = APPLECROSS_PROVIDERS;

// Location configuration
export const LOCATIONS = {
  NORTHSHORE: {
    name: "North Shore Smiles",
    url: "https://downing.smiledocsnetwork.com/",
    providers: ["BCKrqfKxn1rhe6658jkW"],
  },
};

export const locations = [
  "North Shore Smiles",
];

// Brand color palette
export const BRAND_COLORS: Record<string, string> = {
  northshore: "#2E495C",
  smileDocs: "#2E495C",
  smileDocsNetwork: "#2E495C",
};

export const patientType = [
  "New Patient",
  "Existing Patient",
];

export const patientTypeMap: Record<string, string> = {
  "New Patient": "NP",
  "Existing Patient": "CP",
  "Current Patient": "CP",
  "Returning Patient": "CP",
  "New Patient Visit": "NP",
  "Return Patient Visit": "CP",
  "Existing Patient Visit": "CP",
};

// Patient type -> GHL "Visit Type (new)" picklist (contact.visit_type_new)
export const VISIT_TYPE_NEW_MAPPING: Record<string, string> = {
  "New Patient": "New Patient Visit",
  "Existing Patient": "Existing Patient Visit",
};

// Patient type -> GHL "New or Current Patient?" picklist
// (contact.new_or_current_patient only has New / Current / N/A)
export const NEW_OR_CURRENT_PATIENT_MAPPING: Record<string, string> = {
  "New Patient": "New Patient",
  "Existing Patient": "Current Patient",
};

// Display label to service ID mapping - maps dropdown display names to API service IDs
export const DISPLAY_LABEL_TO_SERVICE_ID: Record<string, string> = {
  "Cosmetics (brighten, shape or enhance teeth)": "69d42510d2fce46f38f19e91",
  "General (fillings, dentures, gum issues, other)": "69d42b5ceb881b437f7777cc",
  "Crowns/Veneers (restore teeth in one visit)": "69d428595a0720ef9943ea2c",
  "Invisalign (adults, teens or kids)": "69d428abaad381fb3766bab5",
  "Dental Implants (single, multiple or all-on-4)": "69d4255d098a7a7a16a55482",
  "Exam & Clean (new patient)": "69d429bb4226b7564e8604cd",
  "Exam & Clean (existing patient)": "69d42a41e9e57949b3fc5552",
  "Tooth Whitening (in office or home)": "69d4294d07d70d2fdaa251af",
  "Options for Treatment / Other": "69d42bce597a01e388f58f60",
  "Emergency (toothache, trauma, other)": "69d42aa2597a0152c5f5370d",
  // Direct API names mapping
  "Cosmetic Consultation": "69d42510d2fce46f38f19e91",
  "General Dental Visit": "69d42b5ceb881b437f7777cc",
  "Crowns / Veneers Consultation": "69d428595a0720ef9943ea2c",
  "Invisalign Consultation": "69d428abaad381fb3766bab5",
  "Dental Implant Consultation": "69d4255d098a7a7a16a55482",
  "ZOOM Whitening Exam": "69d4294d07d70d2fdaa251af",
  "Options for Treatment": "69d42bce597a01e388f58f60",
  "Emergency Visit": "69d42aa2597a0152c5f5370d",
  "Dental Emergency": "69d42aa2597a0152c5f5370d",
  "General Dental Concern": "69d42b5ceb881b437f7777cc",
  "Exam & Clean (current patient)": "69d42a41e9e57949b3fc5552",
  "Smile Makeover": "69d42bce597a01e388f58f60",
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": "69d429bb4226b7564e8604cd",
  "Smile Makeover Consultation": "69d42bce597a01e388f58f60",
  "Cosmetic Dentistry Consultation": "69d42510d2fce46f38f19e91",
};

// Service ID mapping - maps display names to API service IDs (updated from JSON)
const SERVICE_ID_MAP: Record<string, string> = {
  ...DISPLAY_LABEL_TO_SERVICE_ID,
};

export const APPLECROSS_SERVICE_IDS: Record<string, string> = SERVICE_ID_MAP;

// Service to Provider mapping - maps service names to available provider IDs (updated from JSON)
export const SERVICE_TO_PROVIDER_MAP: Record<string, string[]> = {
  // Display Labels
  "Cosmetics (brighten, shape or enhance teeth)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "General (fillings, dentures, gum issues, other)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Crowns/Veneers (restore teeth in one visit)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Invisalign (adults, teens or kids)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0"],
  "Dental Implants (single, multiple or all-on-4)": ["TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Exam & Clean (new patient)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Exam & Clean (existing patient)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Tooth Whitening (in office or home)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0"],
  "Options for Treatment / Other": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Emergency (toothache, trauma, other)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],

  // API Names
  "Cosmetic Consultation": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "General Dental Visit": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Crowns / Veneers Consultation": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Invisalign Consultation": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0"],
  "Dental Implant Consultation": ["TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Emergency Visit": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Dental Emergency": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "General Dental Concern": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Options for Treatment": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "ZOOM Whitening Exam": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0"],
  "Exam & Clean (current patient)": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Smile Makeover": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  // Renamed reason-for-appointment option labels
  "Check Up / Cleaning": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Smile Makeover Consultation": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
  "Cosmetic Dentistry Consultation": ["6tSGIHNDFIPaHOcfq9Qj", "TuBfz07nKmhXGMP6BVS0", "khSGB4sT9WfjQ8up4eCa"],
};

// Custom Field IDs for GHL API - North Shore Smiles Account (from curl & JSON)
export const CUSTOM_FIELD_IDS = {
  // Visit & Provider Fields
  VISIT_TYPE: "rs3HlSvoJjKxFAtSfe0M",
  VISIT_TYPE_NEW: "060F0F34FX9opDe0slVk", // contact.visit_type_new
  PROVIDER: "yWjdyXtUTY3rUDUydRUB",
  LOCATION_SD: "c8vZFUNSmII6EOlxEG7a",
  REASON_FOR_VISIT: "71C56X17dTWMOQgcOX7T", // contact.reason_for_visit

  // Service & Patient Type Fields
  SERVICE_OF_INTEREST: "XNvUQqt3nGZZXV96iYyo", // service_of_interest
  PATIENT_TYPE: "UeMXw4u7UCqNLrU052Pv",

  // Date & Time Fields
  APPOINTMENT_DATE: "vmvs7qlBRHS97AGNLtFr",
  APPOINTMENT_TIME: "m5MAr1XiByHytXMwOgof",
  CONTACT_DATE: "aEvU7fo0UOKz45K02Sl4",
  DATE_SUBMITTED: "Vtb4i4ly0ZRw6BrJcQBI",
  APPOINTMENT_CREATED_DATE: "vmvs7qlBRHS97AGNLtFr",
  LAST_INTERACTION_DATE: "FlyNufbUa5NlosCpEpgv",
  LAST_CONVERSION_DATE: "n6iZpOY8lMssJeuFmAD9",
  LAST_VISIT_DATE: "jKtNV2FI1ULvXEnXxVtl",
  LAST_VISIT: "emkIq85EPO0vq0OZbTUs",
  LAST_APPOINTMENT_DATE: "jNpnqad3nmhHgLJu8xT3",
  LAST_FORM_SUBMISSION_DATE: "a9W4nwftMcgq5ZMLTXww",
  FIRST_VISIT_DATE_LOCKED: "Qj2pj8fC4IPqEWAosJAc",
  FIRST_OPPORTUNITY_DATE_LOCKED: "lyqcRUB4faAXFiVkuXFv",
  ORIGINAL_START_DATE: "0GvYymhuKIlxGB1Pqiac",
  DATE_ENTERED: "3XYYy9iEkvpo3la10Yuy",

  // Booking & Source Fields
  BOOKING_SOURCE: "hPr3fsEHLtWWLenMgSpk",
  BOOKING_PAGE: "kGzTM5vXFoIZhTJx5o1K",
  BOOKING_MEDIUM: "6kQAQD9Vq1Wk8GNbklcv",
  LEAD_SOURCE: "Bx1mSeKPXDU7FR8OMDyn",
  LEAD_MEDIUM: "Kyv9n7SaB9IoErNV3oMk",
  MEDIUM: "gXjhycxLTlcFHMqbZl5K",
  REFERRAL_SOURCE: "SFTeiS6O27c4wswgkKpO",
  WHICH_PAGE: "unNuvbTVluhClwanH4Lz",
  ENTRY_SERVICE: "vdW0DRvA1Thu3BkI36GJ",

  // Locked Fields (Program, Origin, Channel, Action, Acquisition)
  PRIMARY_MARKETING_PROGRAM_LOCKED: "hyq89RoWZZZHZLtovhmv",
  PROGRAM: "8wSALCDNjPzZlSvjitBN",
  ORIGIN_LOCKED: "AyWTnOkJrcIsiYyw1K2z",
  CHANNEL_LOCKED: "7umQoJAhdfbjctPeFdkx",
  ACTION_LOCKED: "tN5yJXcAZTiyGF5BtHyg",
  AQUISITION_SOURCE_LOCKED: "DMfImIVqFE6vtdPq5b3D",
  OPTIN_DATE_LOCKED: "CSohlLb2jMmLoGaVg5Sp",
  DATABASE_IMPORT_DATE_LOCKED: "pIH0mJPCdlnxeDBUtdV4",
  STATUS: "VYYrprxut3rQk2oSPUuw",
  MEDIUM_LOCKED: "mL3VCeXzhrGuCo6xA1LX",

  // Notes & Info Fields
  APPOINTMENT_NOTES: "KkQF5jDsZwdYIWVY7AYf",
  APPOINTMENT_NOTES_FIELD: "KkQF5jDsZwdYIWVY7AYf",
  MESSAGE: "cduGFCziUuq8sbWLvH6M",
  MESSAGE_EVENT: "G7aXwxqpytl7IVmiHckW",
  MESSAGE_SD: "KmFvX7qVkL25nc7ykzgw",
  MESSAGE_FORM: "cduGFCziUuq8sbWLvH6M",
  DENTAL_CONCERNS: "JEYXlKTQQWjoYqJH6YOj",
  HOW_DID_YOU_FIND_US: "fkfj7vuLYWIBsAIfIxGk",
  HOW_DID_YOU_HEAR_ABOUT_US: "fkfj7vuLYWIBsAIfIxGk",
  ADDITIONAL_INFORMATION: "ut3NXKecuIBDiuYlctE4",

  // Voucher Fields
  VOUCHER_INVISALIGN: "BRwU0qtxGaNKQCrJNABi",
  VOUCHER_ZOOM: "Mo6MYLsUvJspwj4Wq75T",
  VOUCHER_FSA: "8tOQn1evNgfFTPWwPVkl",
  VOUCHER_EXAM: "uY766efSmMTy45PchGER",
  SMILE_DEALS_VOUCHERS: "QGWCJCMC7V0gBZEKLhJx",
  SMILE_DEALS_VOUCHERS_ADDON: "HDE2jmOJIM7WNNNivO14",
  SMILE_DEALS_SINGLE_LINE: "RG8gSPsBdsiqivsKciks",
  SMILE_DEALS_OPTIN_DATE: "9eSiO1rVS99pBucZDvhv",
  BIRTHDAY_SMILE_DEALS_OPTIN_DATE: "ZO2kouNkj1gSqVyoLZf1",
  SMILE_DEALS_EVENT_DISCOUNT: "mib9eJBOfZvYdi9YlNRv",
  SMILE_DEALS_OFFERS: "mzmuKy3YRCZcsbK6Vahe",

  // Additional Fields
  OFFER_OPTED_INTO: "UfYPv119KAJT5Dm1us6z",
  FREE_GIFT: "8CGu9WsAYpsUI5cOABq0",
  FREE_GIFT_CHOICE: "8CGu9WsAYpsUI5cOABq0",
  OPERATOR: "fBsVkywDlUrKVhv7VPoT",
  STAGE: "uI9f6N3zSVrJdIs6am5U",
  STATUS_OLD: "VYYrprxut3rQk2oSPUuw",
  SERVICE_OLD: "VIPvTmkP2KI7qGkbCPgQ",
  REENGAGEMENT_SOURCE: "umTuv7lFQqEkZMVsGeV4",
  REENGAGEMENT_DATE: "sHEjFTEgAXNFQSZLHBew",
  VISIT_TIME: "w73jkDIeno4MON51szwn",
  VISIT_DATE: "RsxKeNXSI3Dcd2GfJoRh",
  NEW_OR_CURRENT_PATIENT: "L5fdhirQJH2usNrKdsSu",
  REASON_FOR_APPOINTMENT: "1j9RdXtmj6kxCnwhHl0Y",
  OFFICE: "c8vZFUNSmII6EOlxEG7a",
  WHICH_FORM: "xgPgetNFl6vICgTdpcjg",
  WHICH_WEBFORM: "ncUofBBezvrYiKK7hsiX",
  PRIMARY_SOURCE: "hyq89RoWZZZHZLtovhmv",
  CONTACT_DATE_FIELD: "aEvU7fo0UOKz45K02Sl4",
  PATIENT_TYPE_NEW: "L5fdhirQJH2usNrKdsSu",
  LATEST_APPOINTMENT_DATETIME: "kWUWAGSNY4q71iVTCRyo",
};

// Additional utility functions
export const createDynamicServiceProviders = (staffData?: any[]) => staffData || APPLECROSS_PROVIDERS;
export const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
export const getPageSlug = (): string => {
  if (typeof window === "undefined") return "";
  const path = window.location.pathname || "";
  const normalized = path.replace(/(^\/+|\/+$)/g, "");
  return normalized || "/";
};

// Default field values for Dr. Furlan booking system
export const DEFAULT_FIELD_VALUES = {
  PROGRAM: "Doctorpreneur",
  STAGE: "Prospect",
  MEDIUM_LOCKED: "Organic",
  BOOKING_MEDIUM: "Booking Widget",
  ACTION_LOCKED: "Appointment Booking",
  ORIGIN_LOCKED: "Doctorpreneur Program",
  PRIMARY_MARKETING_PROGRAM_LOCKED: "Doctorpreneur Program",
  CHANNEL_LOCKED: "Website",
  AQUISITION_SOURCE_LOCKED: "Website - Booking",
};

// Helper function to get today's date in YYYY-MM-DD format
export const getTodayDate = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

// Helper function to get current datetime for Latest Appointment date/time
export const getCurrentDateTime = (): string => {
  const now = new Date();
  return now.toISOString();
};

// Brand-specific field values
export const BRAND_FIELD_VALUES: Record<string, {
  PROGRAM: string;
  ORIGIN_LOCKED: string;
  PRIMARY_MARKETING_PROGRAM_LOCKED: string;
  AQUISITION_SOURCE_LOCKED: string;
}> = {
  "dentique": {
    PROGRAM: "Doctorpreneur",
    ORIGIN_LOCKED: "Doctorpreneur Program",
    PRIMARY_MARKETING_PROGRAM_LOCKED: "Doctorpreneur Program",
    AQUISITION_SOURCE_LOCKED: "Website - Booking",
  },
  "smile-docs": {
    PROGRAM: "Doctorpreneur",
    ORIGIN_LOCKED: "Smile Docs®",
    PRIMARY_MARKETING_PROGRAM_LOCKED: "Smile Docs®",
    AQUISITION_SOURCE_LOCKED: "Smile Docs® - Booking",
  },
  "dr-furlan": {
    PROGRAM: "Doctorpreneur",
    ORIGIN_LOCKED: "Smile Docs®",
    PRIMARY_MARKETING_PROGRAM_LOCKED: "Smile Docs®",
    AQUISITION_SOURCE_LOCKED: "Smile Docs® - Booking",
  },
  "SDL": {
    PROGRAM: "Doctorpreneur",
    ORIGIN_LOCKED: "Smile Docs®",
    PRIMARY_MARKETING_PROGRAM_LOCKED: "Smile Docs®",
    AQUISITION_SOURCE_LOCKED: "Smile Docs® - Booking",
  },
  "smile-docs-network": {
    PROGRAM: "Doctorpreneur",
    ORIGIN_LOCKED: "Smile Docs®",
    PRIMARY_MARKETING_PROGRAM_LOCKED: "Smile Docs®",
    AQUISITION_SOURCE_LOCKED: "Smile Docs® - Booking",
  },
  "smile-deals": {
    PROGRAM: "Doctorpreneur",
    ORIGIN_LOCKED: "Smile Deals®",
    PRIMARY_MARKETING_PROGRAM_LOCKED: "Smile Deals®",
    AQUISITION_SOURCE_LOCKED: "Smile Deals® - Booking",
  },
};
