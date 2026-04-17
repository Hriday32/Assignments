import { Types, Document } from 'mongoose';
import { ISocialLinks } from './socialMedia.interface';
import { IUserSystemFields } from './systemInfo.interface';
import { Request } from "express";

export interface AuthenticatedRequest extends Request {
  user?: Partial<IUser>;
}

export interface ICommonInfo {
  generalDescription?: string;
  personalInfo?: {
    fullName?: string;
    religion?: string;
    dob?: string;
    nationality?: string;
    bloodGroup?: string;
    gender?: string;
    language?: string;
    languageKnown?: string[];
    maritalStatus?: string;
  };
  contactInfo?: {
    phone?: {
      primaryPhone?: string;
      secondaryPhone?: string;
    };
    address?: {
      currentAddress?: string;
      city?: string;
      country?: string;
      permanentAddress?: string;
    };
  };
}

export interface IDocument {
  documentType?: string;
  documentNumber?: string;
  documentImages?: string[];
}

export interface IIdentityInfo {
  primaryIdNo?: string;
  profileImage?: string;
  identityDocuments?: IDocument[];
}

export interface IEducationList {
  qualification?: string;
  qualificationInstitution?: string;
  startDate?: string;
  qualifiedDate?: string;
  fieldOfStudy?: string;
  lisenceNo?: string;
  documentImages?: [string];
}

export interface IShiftList {
  shift: Types.ObjectId;
}

export interface IProfessionalInfoSurgical {
  perHourCharge?: number;
  perSurgeryCharge?: number;
}
export interface IProfessionalInfo {
  checkInStatus?: boolean;
  avaibilityStatus?: string;
  pan?: string;
  designation?: string;
  consultationFee?: number;
  salary?: number;
  isParamedic?: boolean;
  isSurgeon?: boolean;
  salaryType?: string;
  employeeType?: string;
  shifts?: IShiftList[];
  education?: IEducationList;
  accountDetails?: IBankInfo;
  surgicalDetails?: IProfessionalInfoSurgical;
  qualificationCertificate?: IDocument[];
}

export interface IExperienceList {
  hospitalName?: string;
  jobTitle?: string;
  jobType?: string;
  tenureStartDate?: string;
  tenureEndDate?: string;
}

export interface IExperienceInfo {
  yearOfExperience?: string;
  joinedDate?: string;
  experience?: IExperienceList[];
}

export interface IDepartmentList {
  department?: Types.ObjectId;
  speciality?: Types.ObjectId;
}

export interface IDepartment {
  hirachyFirst?: Types.ObjectId;
  hirachyFirstHOD?: boolean;
  department?: Types.ObjectId;
  departmentHOD?: boolean;
  speciality?: Types.ObjectId;
  specialityHOD?: boolean;
}
export interface IRoomAssignment {
  categoryName?: Types.ObjectId;
  room?: Types.ObjectId;
  bedNumber?: number;
  reason?: string;
}

export interface IBankInfo {
  bankName?: string;
  branchName?: string;
  accountNumber?: string;
  accountHolderName?: string;
  IFSCCode?: string;
  bankType?: string;
}


export interface IInsuranceList {
  insuranceCompany?: string;
  insurancePolicyNo?: string;
  insurancePolicyType?: string;
  insurancePolicyStartDate?: string;
  insurancePolicyEndDate?: string;
  insurancePolicyDocuments?: IDocument[];
}

export interface IReviewList {
  reviewerName?: string;
  reviewerDesignation?: string;
  reviewerInstitution?: string;
  reviewerRating?: number;
  reviewerComment?: string;
  reviewerDate?: string;
  reviewerEmail?: string;
}

export interface IMedicalHistory {
  diseaseName?: string;
  diseaseStartDate?: string;
  diseaseEndDate?: string;
  diseaseMedication?: string;
  diseaseMedicationStartDate?: string;
  diseaseMedicationEndDate?: string;
  diseaseMedicationImages?: string[];
}

export interface IMedicalInfo {
  age?: number;
  height?: string;
  weight?: number;
  bloodGroup?: string;
  medicalHistory?: IMedicalHistory[];
}
export interface IPatientInfo {
  patientId?: string;
  dateOfVisit?: string;
  reasonForRevisit?: string;
  patientStatus?: string;
}
export interface IVendorInfo {
  vendorId?: string;
  contactPerson?: string;
  category?: string[];
  organizationName?: string;
  lisenceNo?: string;
  organizationContact?: string;
  organizationPAN?: string;
  billingCycle?: number;
  creditLimit?: number;
}
export interface IResellerInfo {
  resellerId?: string;
  ipdOpd?: string[];
  department?: [Types.ObjectId];
  paymentDischarge?: string;
  paymentType?: string;
  paymentRate?: number;
  accountDetails?: IBankInfo;
}
export interface ITransferInformation {
  transferedBy?: Types.ObjectId;
  transferedHospital?: string;
  date?: string;
}
export interface ISurgicalTimeFrames {
  timeFrame?: string;
  avaibilityStatus?: boolean;
}
export interface ISurgicalDetailsInfo {
  schedules?: ISurgicalTimeFrames[];
  date?: string;
}

export interface INurseInfo {
  nurseId?: string;
  nurseDepartment?: string;
  designation?: string;
  licenseNumber?: string;
}
export interface IStoreInfo {
  store?: Types.ObjectId;
  accessFor?: string[];
}
export interface IDoctorInfo {
  doctorId?: string;
}

export interface IUser extends IUserSystemFields {
  fullName: string;
  email: string;
  gender: string;
  contact: number;
  userId: string;
  address: {
    location:string;
    city:string;
    state:string;
  };
  password?: string;
  profileImage?: string;
  role: string;
  FCMToken?: string;
  documentList?: IDocument[];
  rating?: number;
  commonInfo?: ICommonInfo;
  identityInformation?: IIdentityInfo;
  socialLinks?: ISocialLinks;
  reviews?: IReviewList[];
  experienceDetails?: IExperienceInfo;
}
