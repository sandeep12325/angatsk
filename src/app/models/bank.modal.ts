import { TestBed } from "@angular/core/testing";

export interface contactDetails {
    phone: number;
    alternatePhone: number
}
export interface ProjectManager {
    employeeId: number;
    fullName: string;
    email: string;
    contactDetails: contactDetails
}
export interface Headquarters {
    city: string;
    state: string;
    pincode: number;
}
export interface Client {
    clientId: number;
    companyName: string;
    headquarters: Headquarters
}

export interface Task {
    taskId: number;
    title: string;
    priority: string;
    assignedTo: string;
    estimatedHours: number
}
export interface Modules {
    moduleId: number;
    moduleName: string;
    completed: boolean;
    tasks: Task[]
}

export interface ProjectManager {
    employeeId: number;
    fullName: string;
    contactDetails: contactDetails
}

export interface Team {
    employeeId: number;
    fullName: string;
    designation: string;
    skills: string[];
    experience: number
}

export interface BankManage {
    projectId: number;
    projectName: string;
    description: string;
    isActive: boolean;
    startDate: string;
    projectManager: ProjectManager;
    client: Client;
    technologies: string[];
    teamMembers: Team[];
    modules: Modules[]
}