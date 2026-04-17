interface ModuleSettings {
  [key: string]: string;
}

const constants = {
  objectIdRegex: /^[0-9a-fA-F]{24}$/,
  SALT: 10,
  JWT_SECRET: process.env.JWT_SECRET || '',
  MAXUSERDOCSIZE: 10,
  URI: process.env.MONGO_URI || '',

  DB: {
    DEPARTMENTROLE: 'role',
    USERPERMISSION: 'userpermission',
    ROLEBASEDPERMISSION: 'rolebasedpermission',
    CONVERSATION: 'conversation',
    MESSAGE: 'message',
    SUBJECT: 'subject',
    COURSE: 'course',
    TUTORREQUEST: 'tutorrequest',
    USER: 'user',
    COUNTER: 'counter',
    BOARDOFDIR: 'bod',
    CAREER: 'career',
    GALLERY: 'gallery',
    CATEGORY: 'category',
    PUBLISHER: 'publisher',
    BLOG: 'blog',
    WISHLIST: 'wishlist',
    CART: 'cart',
    ORDER: 'order',
    BANNER: 'banner',
    ABOUTUS: 'aboutus',
    RETURNPOLICY: 'returnpolicy',
    NEWSLETTER: 'newsletter',
    CONTACTUS: 'contactus',
    REVIEW: 'review',
    PROPERTY: 'property',
    FAVOURITE: 'favourite',

    // system setting
    SYSTEMSETTING: 'systemsetting',
    PRINTERSETTING: 'printersetting',
    FINGERPRINT: 'fingerprint',

    NOTIFICATION: 'notification',



  },

  SUPERADMIN: {
    email: process.env.SUPER_ADMIN_EMAIL || '',
    password: process.env.SUPER_ADMIN_PASS || '',
  },

  NotificationType: {
    // profile management
    PROFILEUPDATE: 'PROFILEUPDATE',
    PASSWORDCHANGE: 'PASSWORDCHANGE',
    ACCOUNTLOCKED: 'ACCOUNTLOCKED',
    ACCOUNTACTIVATED: 'ACCOUNTACTIVATED',

    // subscription notification
    PRENOTIFICATIONSUBSCRIPTION: 'PRENOTIFICATIONSUBSCRIPTION',
    POSTNOTIFICATIONSUBSCRIPTION: 'POSTNOTIFICATIONSUBSCRIPTION',

    // pharmacy management
    MEDICINEPICKUP: 'MEDICINEPICKUP',
    MEDICINEREQUEST: 'MEDICINEREQUEST',
    PRESCRIPTIONEXPIRED: 'PRESCRIPTIONEXPIRED',
    STOCKUNAVAILABLE: 'STOCKUNAVAILABLE',
    MEDICATIONREMINDER: 'MEDICATIONREMINDER',

    // canteen & food
    FOODREQUEST: 'FOODREQUEST',
    ORDERREADY: 'ORDERREADY',
    ORDERCANCELLED: 'ORDERCANCELLED',
    // report & bills
    REPORTAVAILABLE: 'REPORTAVAILABLE',
    REPORTDELAYED: 'REPORTDELAYED',
    REPORTERROR: 'REPORTERROR',

    // appointment
    APPOINTMENTBOOKED: 'APPOINTMENTBOOKED',
    APPOINTMENTREMINDER: 'APPOINTMENTREMINDER',
    APPOINTMENTCANCELLED: 'APPOINTMENTCANCELLED',
    APPOINTMENTRESCHEDULED: 'APPOINTMENTRESCHEDULED',
    // Attendance
    ATTENDANCEPENDING: 'ATTENDANCEPENDING',
    ATTENDANCEPRESENT: 'ATTENDANCEPRESENT',
    ATTENDANCEABSENT: 'ATTENDANCEABSENT',
    ATTENDANCELATE: 'ATTENDANCELATE',
    // Leave
    LEAVEREQUESTED: 'LEAVEREQUESTED',
    LEAVEREJECTED: 'LEAVEREJECTED',
    LEAVEAPPROVED: 'LEAVEAPPROVED',
    LEAVEREMINDER: 'LEAVEREMINDER',
    // Leave
    VENDORCREDITLIMIT: 'VENDORCREDITLIMIT',
    VENDORCREDITLIMITEXPIRATION: 'VENDORCREDITLIMITEXPIRATION',
    VENDORCREDITLIMIT5DAYSBEFORE: 'VENDORCREDITLIMIT5DAYSBEFORE',
    VENDORCREDITLIMITEXCEED: 'VENDORCREDITLIMITEXCEED',
  },

  PAYMENTSEXPENSES: {
    SALARY_PAYMENT: 'SALARY_PAYMENT',
    ADVANCE_PAYMENT: 'ADVANCE_PAYMENT',
    APPOINTMENT_PAYMENT: 'APPOINTMENT_PAYMENT',
    LABORATORY_BILL_PAYMENT: 'LABORATORY_BILL_PAYMENT',
    RADIOLOGY_BILL_PAYMENT: 'RADIOLOGY_BILL_PAYMENT',
    OVERTIME_ALLOWANCE: 'OVERTIME_ALLOWANCE',
    SURGERY_INCENTIVES: 'SURGERY_INCENTIVES',
    BONUSES: 'BONUSES',
    TRAVEL_ALLOWANCE: 'TRAVEL_ALLOWANCE',
    TRAINIG_COST: 'TRAINIG_COST',
    PROTECTIVE_GEARS: 'PROTECTIVE_GEARS',
    SALES_VOUCHER: 'SALES_VOUCHER',
    SALES_RETURN_VOUCHER: 'SALES_RETURN_VOUCHER',
    PURCHASE_VOUCHER: 'PURCHASE_VOUCHER',
    PURCHASE_RETURN_VOUCHER: 'PURCHASE_RETURN_VOUCHER',
    AMBULANCE_INCOME: 'AMBULANCE_INCOME',
    AMBULANCE_MAINTAINANCE: 'AMBULANCE_MAINTAINANCE',
    WARD_CHARGE: 'WARD_CHARGE',
    DONATION_INCOME: 'DONATION_INCOME',
    DONATION_EXPENSE: 'DONATION_EXPENSE',
    BLOOD_BANK_INCOME: 'BLOOD_BANK_INCOME',
    BLOOD_BANK_EXPENSE: 'BLOOD_BANK_EXPENSE',
    ORGAN_DONATION_INCOME: 'ORGAN_DONATION_INCOME',
    ORGAN_DONATION_EXPENSE: 'ORGAN_DONATION_EXPENSE',
    OTHER: 'OTHER',
  },

  SHIFTTYPEENUM: ['DAILY', 'WEEKLY', 'MONTHLY', 'FOREVER'],
  GENDERENUM: ['MALE', 'FEMALE', 'OTHER', 'INFANT', 'CHILD'],
  ATTENDANCESTATUSENUM: ['PRESENT', 'ABSENT', 'LEAVE', 'LATE'],
  CHECKUPSTATUS: [
    'NEW',
    'FOLLOWUP',
    'PRE-CHECKED',
    'CHECKED-UP',
    'ADMITTED',
    'DISCHARGED',
  ],
  AGEGROUPENUM: [
    '0-1',
    '2-5',
    '6-12',
    '13-17',
    '18-35',
    '36-50',
    '51-65',
    '66-above',
  ],
  PRODUCTCAT:["FEATURED", "BEST-SELLER", "NEW-ARRIVAL", "OFFER"],
  REPORTEMUM: ['PENDING', 'SAMPLE-COLLECTED', 'REPORTED', 'VERIFIED'],
  TESTSTATUS: [
    'PENDING',
    'ON-QUE',
    'DISPATCHED',
    'PUBLISHED',
    'CANCELLED',
    'VERIFIED',
  ],
  DONATIONCATEGORYENUM: ['FINANCE', 'EQUIPMENT'],
  SAMPLETYPE: ['BLOOD', 'URINE', 'STOOL', 'SPUTUM', 'CSF', 'OTHER'],
  SPECIALINSTRUCTION: [
    'FASTING',
    'ICE-TRANSPORT',
    'PROTECTED-LIGHT',
    'SPECIAL',
    'OTHER',
  ],
  PRODUCTCATEGORY: [
    'DRUG',
    'MEDICAL-SUPPLIES',
    'DEVICES',
    'PERSONALCARE-TOILETRIES',
    'LIFESTYLE-PRODUCT',
    'BEAUTIES-SKIN-CARE',
    'LAB-TEST',
    'OTHER',
  ],
  LAUNDRYITEM: [
    'PATIENT_GOWN',
    'STAFF_UNIFORM',
    'SURGICAL_GOWN',
    'BED_SHEET',
    'PILLOW_CASE',
    'BLANKET',
    'TOWEL',
    'CURTAIN',
    'MATTRESS_COVER',
    'OTHER',
  ],

  HOUSEKEEPING_PRODUCT_CAT: [
    'CLEANING_AGENT',
    'DISINFECTANT',
    'DETERGENT',
    'SANITIZER',
    'MOP_AND_BUCKET',
    'BROOM_AND_BRUSH',
    'GLOVES',
    'APRON_PPE',
    'GARBAGE_BAGS',
    'TROLLEY',
    'SPRAY_BOTTLES',
    'TOILET_CLEANER',
    'AIR_FRESHENER',
    'CLEANING_CLOTHS',
    'OTHER_EQUIPMENT',
  ],

  SKINCARECATEGORYENUM: [
    'CLEANSER',
    'MOISTURIZER',
    'SERUM',
    'TONER',
    'SUNSCREEN',
    'MASK',
    'EXFOLIATOR',
    'LIP-CARE',
    'EYE-CREAM',
    'BODY-LOTION',
    'OTHER',
  ],
  LABTESTCATEGORYENUM: [
    'ANALYSER',
    'CENTRIFUSE',
    'MICROSCOPE',
    'INCUBATOR',
    'SPECTROPHOTOMETER',
    'OTHER',
  ],
  BEDSTATUS: ['ASSIGNED', 'AVAILABLE'],
  NOTIFICATIONSTATUS: ['READ', 'UNREAD'],
  NOTIFICATIONTYPE: [
    'INFO',
    'ALERT',
    'REMINDER',
    'NOTIFICATION',
    'MESSAGE',
    'CUSTOM',
  ],
  SALARYTYPE: ['PERHOUR', 'PERPATIENT', 'PERDAY', 'PERSHIFT', 'PERMONTH'],
  PAYMENTMETHOD: ['CASH', 'BANK', 'CHEQUE', "WALLET"],
  PAYMENTSTATUS: ['PENDING', 'PAID', 'PARTIALLY-PAID', 'REJECTED'],
  FORMENUM: [
    'TABLET',
    'INJECTION',
    'LIQUID',
    'CREAM',
    'GEL',
    'POWDER',
    'OTHER',
  ],
  ROUTEENUM: ['ORAL', 'INJECTION', 'TOPICAL', 'INHALATION', 'OTHER'],
  PACKAGINGENUM: ['BOX', 'BOTTLE', 'STRIP', 'VIAL', 'OTHER'],
  SALEPURCHASEENUM: [
    'SALE',
    'PURCHASE',
    'SALERETURN',
    'PURCHASERETURN',
    'SAMPLE',
    'DISPATCH',
    'OLDSTOCK',
    'ORDER-REQUEST',
  ],
  DONATIONENUM: ['DONATION-IN', 'DONATION-OUT'],
  IPDOPD: ['IPD', 'OPD', 'BOTH', 'EMERGENCY', 'OT', "LABORATORY", "RADIOLOGY"],
  FACILITY: ['IPD', 'OPD', 'EMERGENCY', 'SURGERY', "OT"],
  PAYMENTDISCHARGEINTERVAL: [
    'DAILY',
    'WEEKELY',
    'HALF-MONTHLY',
    'MONTHLY',
    'QUARTERLY',
    'YEARLY',
  ],
  TOKENENUM: ['IN-QUE', 'RUNNING', 'COMPLETED', 'CANCEL'],
  MAINTAINANCESTATUS: ['GOOD', 'OUT-OF-ORDER', 'NEED-MAINTAINANCE'],
  OTSTATUS: ['SCHEDULED', 'IN-PROGRESS', 'COMPLETED', 'CANCELLED'],
  AVAILABILITYSTATUS: ['AVAILABLE', 'ON-DUTY', 'MAINTAINANCE'],
  VEHICLEMAINTAINANCESTATUS: ['PENDING' , 'SUCCESS' , 'ON-GOING' ],
  AVAILABILITYSTATUSPEOPLE: [
    'AVAILABLE',
    'ON_CALL',
    'IN_SURGERY',
    'ROUNDING',
    'ON_BREAK',
    'OFF_DUTY',
    'NOT_AVAILABLE',
    'EMERGENCY_ONLY',
    'REMOTE_ONLY',
  ],
  AMBULANCEASSIGNMENT: ['PENDING', 'ASSIGNED', 'COMPLETED', 'CANCELLED'],
  ALLOWANCECAT: ['PERCENTAGE', 'FLAT'],
  LEAVETYPE: [
    'CASUAL',
    'SICK',
    'EARNED',
    'MATERNITY',
    'PATERNITY',
    'UNPAID',
    'COMP_OFF',
    'HALF_DAY',
    'OTHER',
  ],
  LEAVESTATUS: ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'REVOKED'],
  SURGERYCAT: [
    'GENERAL',
    'ORTHOPEDIC',
    'CARDIAC',
    'NEURO',
    'COSMETIC',
    'OTHER',
    'OBSTETRICS',
    'ENT',
    'OPHTHALMOLOGY',
    'DENTAL',
  ],
  DIETTYPE: [
    'REGULAR',
    'SOFT',
    'PUREED',
    'LIQUID',
    'CLEAR_LIQUID',
    'LOW_SODIUM',
    'LOW_FAT',
    'DIABETIC',
    'RENAL',
    'CARDIAC',
    'HIGH_PROTEIN',
    'LOW_RESIDUE',
    'GLUTEN_FREE',
    'LACTOSE_FREE',
    'VEGETARIAN',
    'VEGAN',
    'KETO',
  ],
  ORGANTYPE: [
    'HEART',
    'LUNG',
    'LIVER',
    'KIDNEY',
    'PANCREAS',
    'INTESTINE',
    'CORNEA',
    'SKIN',
    'BONE',
    'BONE MARROW',
    'TENDON',
    'VEIN',
  ],
  CANTEENPRODUCTENUM: [
    'SNACKS',
    'BEVERAGES',
    'MEALS',
    'DESSERTS',
    'PACKAGED_FOOD',
    'FRUITS',
    'DAIRY_PRODUCTS',
    'BAKERY_ITEMS',
    'VEGETARIAN',
    'NON_VEGETARIAN',
    'HEALTHY_CHOICES',
    'GRAINS_AND_PULSES',
    'SPICES_AND_SEASONINGS',
    'VEGETABLES',
    'COOKING_OIL',
    'FLOUR_AND_RICE',
    'MEAT_AND_POULTRY',
    'SWEETENERS',
    'DAIRY_INGREDIENTS',
    'COOKING_EQUIPMENT',
    'STORAGE_CONTAINERS',
    'UTENSILS',
    'APPLIANCES',
    'CLEANING_SUPPLIES',
    'OTHER',
  ],
  PATIENT_STATUS_LIST: [
    'NEW',
    'ADMITTED',
    'DISCHARGED',
    'UNDER_TREATMENT',
    'REFERRED',
    'FOLLOW_UP',
    'EMERGENCY',
    'CRITICAL',
    'STABLE',
    'ICU',
    'RECOVERING',
    'DECEASED',
    'LEFT_AGAINST_MEDICAL_ADVICE',
    'NO_SHOW',
  ],
  DELIVERYSTATUS:["PENDING", "SHIPPED", "DELIVERED", "CANCELLED", "RETURNED"],



  ROLEENUM: [
    'SUPERADMIN',
    'TEACHER',
    'STUDENT',
  ],

  USERROLE: {
    SUPERADMIN: 'SUPERADMIN',
    TEACHER: 'TEACHER',
    STUDENT: 'STUDENT'
  },

  DEPARTMENT: {
    ACCOUNTANT: 'Accountant',
    TEACHER: 'Teacher',
    STAFF: 'Staff',
    PARENT: 'Parent',
    STUDENT: 'Student',
  },

  OBJECTREGEX: /^[a-f\d]{24}$/i,

  PERMISSIONS: {
    NONE: 'NONE',
    READ: 'READ',
    CREATE: 'WRITE',
    UPDATE: 'UPDATE',
    DELETE: 'DELETE',
  },

  PERMISSION_LEVELS: {
    NONE: 0, // 0000
    READ: 1 << 0, // 0001
    WRITE: 1 << 1, // 0010
    UPDATE: 1 << 2, // 0100
    DELETE: 1 << 3, // 1000
  },

  PERMISSION_COMBINATIONS: {
    NONE: 0, // 0
    READ_ONLY: 1, // 1
    READ_WRITE: 1 | (1 << 1), // 3
    READ_WRITE_UPDATE: 1 | (1 << 1) | (1 << 2), // 7
    FULL_ACCESS: 1 | (1 << 1) | (1 << 2) | (1 << 3), // 15
  },

  // admin module
  PERMISSIONMODULES: {
    Dashboard: 10001,
    Patient: 10002,
    MedicalStaff: 10005,
    NonMedicalStaff: 10006,
    TokenManagement: 10007, 
    TokenConfiguration: 10008,
    ShiftManagement: 10009,
    Attendance: 10014,
    BedAllocation: 10015,
    OPD: 10018,
    IPD: 10023,
    Emergency: 10024,
    OperationTheater: 10025,
    Certificate: 10029,
    Ambulance: 10030,
    HouseKeeping: 10035,
    Donor: 10039,

    TestRequest: 10044,
    TestResult: 10045,

    BillingAndPayments: 10046,

    TestConfig: 10048,

    RadiologyTestRequest: 10052,

    RadiologyResult: 10053, 

    RadiologyBillingAndPayment: 10054,
    RadiologyTestConfig: 10056,

    POS: 10060,
    MedicineRequest: 10061,
    FinanceSection: 10062,

    // CanteenPurchase: 10071,
    // CanteenMenuList: 10072,
    // CanteenDietChart: 10073,
    // CanteenInventory: 10074,
    // CanteenBillingFinance: 10077,
    FinancialOperation: 10066,
    Payroll: 10069,
    ExpensesManagement: 10072,
    PurchaseManagement: 10076,

    BankingDetails: 10085,
    Accounting: 10088,

    Settings: 10097,

    CommissionManagement: 10102,
    ReportSection: 10104,
    PricingConfiguration: 10105,


    // finance management 
    AccountPayable:11001,
    AccountReceivable:11005,
    LedgerManagement:11009,
    BudgetManagement:11016,
    RevenueManagement:11019,
    SSFManagement:20001,
  },

  PERMISSIONSUBMODULES: {
    // Patient submodules
    OutPatient: 10003,
    InPatient: 10004,

    // Shift Management submodules
    DailyList: 10010,
    ShiftConfig: 10011,
    ShiftAssign: 10012,
    MyShift: 10013,

    // Bed Allocation submodules
    BedAllocationList: 10016,
    RoomDetails: 10017,

    // OPD submodules
    AppointmentList: 10019,
    OPDAppointmentForm: 10020,
    GeneralCheckup: 10021,
    DoctorsAppointment: 10022,

    // Operation Theater submodules
    SurgeryAvailability: 10026,
    AssignOT: 10027,
    OTConfiguration: 10028,

    // Ambulance submodules
    AmbulanceType: 10031,
    AmbulanceList: 10032,
    AmbulancePriceConfig: 10033,
    AmbulanceInquiry: 10034,

    // House Keeping submodules
    HouseKeepingAssignment: 10036,
    HouseKeepingInventory: 10037,
    HouseKeepingProducts: 10038,

    // Donation Management submodules
    DonorList: 10040,
    ReceiverList: 10041,
    BloodBank: 10042,
    CashEquipment: 10043,

    // Laboratory submodules
    LabInvoiceList: 10047,
    LabDepartmentConfig: 10049,
    LabSubCategoryConfig: 10050,
    LabTestTypeConfig: 10051,

    // Radiology submodules
    RadiologyInvoiceList: 10055,
    // RadiologyDepartment: 10057,
    RADIOLOGYDEPARTMENT: 10057,
    RadiologyServiceTypeList: 10058,
    RadiologyTestListConfig: 10059,

    // Pharmacy submodules
    PharmacyExpense: 10063,
    PharmacySales: 10064,
    PharmacyReport: 10065,

    // Billing and Payment submodules
    FinancialInvoice: 10067,
    AdvancePayment: 10068,
    PayrollList: 10070,
    PayrollConfig: 10071,

    // Expenses Management submodules
    ExpensesList: 10073,
    ExpensesCategory: 10074,
    ExpensesVoucher: 10075,

    // Purchase Management submodules
    PurchaseList: 10077,
    ProductList: 10078,
    UNVIERSALINVENTORYLIST: 10079,
    VendorOrderList: 10080,
    VendorBilling: 10081,
    PurchaseRequest: 10082,
    PurchaseReturn: 10083,
    VendorList: 10084,

    // Banking Details submodules
    BankDetails: 10086,
    TransactionDetails: 10087,

    // Accounting submodules
    // BalanceSheet: 10089,
    // PaymentVoucher: 10090,
    PurchaseReturnVoucher: 10091,
    SalesVoucher: 10092,
    // SalesReturn: 10093,
    TransactionList: 10094,
    GeneralLedgerBalance: 10095,
    IncomeStatement: 10096,

    // Settings submodules
    RoleManagement: 10098,
    DepartmentConfig: 10099,
    WardConfig: 10100,
    NotificationSetup: 10101,

    // Commission Management submodules
    CommissionConfig: 10103,

    // Report submodules
    Report: 10104,

    // Pricing Config submodules
    CategoryList: 10106,
    ServiceItemList: 10107,

//Account Payable
    PurchaseInvoice:11002,
    PaymentVoucher:11003,
    SalesReturn:110033,
    GoodsRecieptNote:11004,


//Account Receivable    
    PatientDueInvoice:11006,

 // Ledger Management
    GeneralLedger:11010,
    SubsidiaryLedger:11011,
    JournalEntries:11012,
    TrialBalance:11013,
    ProfitLossStatement:11014,
    BalanceSheet:11015,


  // Budget Management
    ExpensesFosrecast:11017,
    CostControlAnalysis:11018,


    // Revenue Management
    Consultation:11020,
    Surgery:11021,
    PharmacySale:11022,
    LaboratoryBilling:11023,
    RadiologyBilling:110233,
    RevenueTracking:11024,
    RevenueReport:11025,

    // ssf management

  
    SSFBooking:20002,
    SSFClaim:20003,
    SSFPatient:20004,
    SSFSetup:20005,

  },


  MODULE_SUBMODULE_MAP: {
    10001: [], // Dashboard - no submodules
    10002: [10003, 10004], // Patient - Out Patient, In Patient
    10005: [], // Medical Staff - no submodules
    10006: [], // Non Medical Staff - no submodules
    10007: [], // Token Management - Token List, Token Configuration
    10008: [],
    10009: [10010, 10011, 10012, 10013], // Shift Management - Daily List, Shift Config, Shift Assign, My Shift
    10014: [], // Attendance - no submodules
    10015: [10016, 10017], // Bed Allocation - Bed Allocation List, Room Details

    10018: [10019, 10020, 10021, 10022], // OPD - Appointment List, OPD Appointment Form, General Checkup, Doctors Appointment
    10023: [], // IPD - no submodules
    10024: [], // Emergency - no submodules
    10025: [10026, 10027, 10028], // Operation Theater - Surgery Availability, Assign OT, OT Configuration
    10029: [], // Certificate - no submodules
    10030: [10031, 10032, 10033, 10034], // Ambulance - Ambulance Type, Ambulance List, Ambulance Inquiry, Ambulance Assignment
    10035: [10036, 10037, 10038], // House Keeping - Assignment, Inventory, Products
    10039: [10040, 10041, 10042, 10043], // Donation Management - Donor List, Receiver List, Blood Bank, Cash & Equipment
    10044: [], // Laboratory -LABTESTREQUESTLIST no Submodule Type Config
    10045: [], //LABTESTRESULT no submodule
    10046: [10047], //billing & payments --invoice list
    10048: [10049, 10050, 10051], //test-config --department config, subcat config, test type config

    10052: [], // Radiology Test Request

    10053: [], // Radiology test result

    10054: [10055], // Radiology billing & payments - no submodule Invoice List,

    10056: [10057, 10058, 10059], // Radiology -  Department, Sub Department, Test List Config

    10060: [], // Pharmacy - POS
    10061: [], // Pharmacy -  Medicine Request

    10062: [10063, 10064, 10065], // Finance - Expenses, Sales, Reports
    10066: [10067, 10068], // Financial Operation - Invoice, Advance Payment
    10069: [10070, 10071], // Payroll - Payroll List, Payroll Config
    10072: [10073, 10074, 10075], // Expenses Management - Expenses List, Expenses Category, Voucher
    10076: [10077, 10078, 10079, 10080, 10081, 10082, 10083, 10084], // Purchase Management - Purchase List, Product List, Universal Inventory List, Vendor Order List, Vendor Billing, Purchase Request, Purchase Return, Vendor List

    10085: [10086, 10087], // Banking Details - Bank Details, Transaction Details
    10088: [10089, 10090, 10091, 10092, 10093, 10094, 10095, 10096], // Accounting - Balance Sheet, Payment Voucher, Purchase Return Voucher, Sales Voucher, Sales Return, Transaction List, General Ledger Balance, Income Statement
    10097: [10098, 10099, 10100, 10101], // Settings - Role Management, Department Config, Ward Config, Notification Setup
    10102: [10103], // Commission Management - Commission Config
    10104: [], // Report - no submodules
    10105: [10106, 10107], // Pricing Config - Category List, Service Item List

    11001:[11002,11003,110033,11004], //Account Payable
    11005:[11006, 11007 ], //Account Receivable
    11009:[11010, 11011, 11012, 11013, 11014, 11015], //Ledger Management
    11016:[11017, 11018], //Budget Management
    11019:[11020, 11021, 11022, 11023, 110233, 11024, 11025], //Revenue Management
    20001:[20002,20003,20004,20005], //SSF Management
  },
} as const;

export default constants;
