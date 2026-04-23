// Realistic Indian context data for simulations

export const INDIAN_CITIES = [
  "Mumbai", "Delhi", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune",
  "Ahmedabad", "Jaipur", "Lucknow", "Surat", "Kanpur", "Nagpur", "Indore",
  "Thane", "Bhopal", "Visakhapatnam", "Patna", "Vadodara", "Ghaziabad"
];

export const INDIAN_STATES = [
  { name: "Maharashtra", intensity: 95 },
  { name: "Delhi", intensity: 88 },
  { name: "Karnataka", intensity: 76 },
  { name: "Tamil Nadu", intensity: 71 },
  { name: "Gujarat", intensity: 64 },
  { name: "Telangana", intensity: 58 },
  { name: "West Bengal", intensity: 52 },
  { name: "Uttar Pradesh", intensity: 49 },
  { name: "Rajasthan", intensity: 38 },
  { name: "Kerala", intensity: 32 },
  { name: "Punjab", intensity: 28 },
  { name: "Haryana", intensity: 26 },
  { name: "Madhya Pradesh", intensity: 22 },
  { name: "Bihar", intensity: 18 },
  { name: "Odisha", intensity: 14 },
];

export const INDIAN_NAMES = [
  "Rajesh Kumar", "Priya Sharma", "Amit Patel", "Sneha Reddy", "Vikram Singh",
  "Anjali Mehta", "Rohan Gupta", "Kavya Iyer", "Arjun Nair", "Pooja Verma",
  "Karan Malhotra", "Divya Pillai", "Nikhil Joshi", "Riya Kapoor", "Sanjay Rao",
  "Neha Agarwal", "Manish Tiwari", "Shreya Bose", "Aditya Khanna", "Meera Das"
];

export const INDIAN_BANKS = ["SBI", "HDFC", "ICICI", "Axis", "Kotak", "PNB", "Yes Bank", "IDFC First", "IndusInd"];

export const UPI_HANDLES = ["@okaxis", "@paytm", "@ybl", "@oksbi", "@okhdfcbank", "@icici", "@ibl", "@upi"];

export const MERCHANTS = [
  "Amazon India", "Flipkart", "Swiggy", "Zomato", "BigBasket", "Myntra",
  "BookMyShow", "MakeMyTrip", "Uber", "Ola", "Reliance Smart", "DMart",
  "PhonePe Store", "Apollo Pharmacy", "Tata Cliq", "Croma", "Lenskart"
];

export const SAMPLE_SMS = {
  clean: "Hi! Your Amazon order #IN29384 has been shipped and will arrive by Tuesday. Track at amzn.in/track. Thank you for shopping with us.",
  phishing: "URGENT: Your SBI account will be BLOCKED today. Click http://sbi-verify.tk/kyc immediately to verify KYC and avoid suspension. Share OTP with our agent.",
  otpScam: "Dear Customer, ₹49,999 will be debited from your HDFC account for iPhone purchase. To CANCEL call +91-9876543210 immediately and share OTP sent to you."
};

export const PHISHING_KEYWORDS = ["URGENT", "BLOCKED", "verify", "KYC", "OTP", "click", "CANCEL", "suspension", "immediately", "debited"];

const random = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateUpiId = (name?: string) => {
  const baseName = (name || random(INDIAN_NAMES)).split(" ")[0].toLowerCase();
  return `${baseName}${randInt(10, 999)}${random(UPI_HANDLES)}`;
};

export const maskUpi = (upi: string) => {
  const [user, handle] = upi.split("@");
  if (!handle) return upi;
  return `${user.slice(0, 2)}***@${handle}`;
};

export const maskCard = () => {
  const last4 = randInt(1000, 9999);
  return `**** **** **** ${last4}`;
};

export const maskPhone = () => `+91 ${randInt(70, 99)}***${randInt(1000, 9999)}`;

export const generateTransactionId = () => `TXN${Date.now().toString().slice(-6)}${randInt(100, 999)}`;

export const generateAlertId = () => `ALT-${new Date().getFullYear()}-${String(randInt(1, 9999)).padStart(4, "0")}`;

export const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const generateAmount = (min = 100, max = 50000) => randInt(min, max);

export const randomChoice = random;
export const randomInt = randInt;
