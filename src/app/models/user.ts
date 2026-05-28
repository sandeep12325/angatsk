export interface Address {
    city: string;
    state: string;
    pincode: number;
}

export interface Education {
    degree: string;
    college: string;
    passingYear: number
}
export interface PersonalDetails {
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
}

export interface Employee {
    id: number;
    personalDetails: PersonalDetails;
    address: Address;
    education: Education[];
}