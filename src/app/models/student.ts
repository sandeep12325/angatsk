export interface address {
    city: string;
    pincode: number;
}

export interface companyDetails {
    companyName: string,
    experience: number;
}
export interface Employee {
    id: number;
    name: string;
    email: string;
    address: address;
    skills: string[]
    companyDetails: companyDetails;
}