import { Employee } from "../models/student";

export const STUDENT_DATA: Employee[] = [
    {
        id: 1,

        name: 'Rahul',

        email: 'rahul@gmail.com',

        address: {
            city: 'Delhi',
            pincode: 110001
        },

        skills: [
            'Angular',
            'JavaScript'
        ],

        companyDetails: {
            companyName: 'TCS',
            experience: 3
        }
    }

]