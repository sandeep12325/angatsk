import { BankManage } from "../models/bank.modal";
import { hotelBookings } from "../models/hotel,model";

export const BANK_DATA: BankManage[] = [
    {
        projectId: 101,

        projectName: 'Banking Management System',

        description: 'Enterprise banking application',

        isActive: true,

        startDate: '2026-01-10',

        projectManager: {

            employeeId: 1,

            fullName: 'Rahul Sharma',

            email: 'rahul@gmail.com',

            contactDetails: {

                phone: 9999999999,

                alternatePhone: 8888888888

            }

        },

        client: {

            clientId: 5001,

            companyName: 'HDFC Bank',

            headquarters: {

                city: 'Mumbai',

                state: 'Maharashtra',

                pincode: 400001

            }

        },

        technologies: [
            'Angular',
            'TypeScript',
            'RxJS',
            'Node.js'
        ],

        teamMembers: [

            {
                employeeId: 2,

                fullName: 'Amit Verma',

                designation: 'Frontend Developer',

                skills: [
                    'Angular',
                    'JavaScript'
                ],

                experience: 3
            },

            {
                employeeId: 3,

                fullName: 'Neha Singh',

                designation: 'Backend Developer',

                skills: [
                    'Node.js',
                    'MongoDB'
                ],

                experience: 4
            }

        ],

        modules: [

            {
                moduleId: 11,

                moduleName: 'Authentication',

                completed: false,

                tasks: [

                    {
                        taskId: 1001,

                        title: 'Login API Integration',

                        priority: 'High',

                        assignedTo: 'Amit Verma',

                        estimatedHours: 10
                    },

                    {
                        taskId: 1002,

                        title: 'JWT Token Handling',

                        priority: 'Medium',

                        assignedTo: 'Rahul Sharma',

                        estimatedHours: 8
                    }

                ]

            }

        ]

    }
]

export const Hotel_DATA: hotelBookings[] = [
    {
        hotel: {
            id: 1,
            name: "Taj Hotel",
            address: "Delhi",
            contact: "9876543210",
            rating: 5
        },
        hindex: 101,
        rateype: 1,
        rtselected: [
            {
                roomId: 201,
                roomType: "Deluxe Room",
                price: 3500,
                adults: 2,
                children: 1,
                available: true
            }
        ]
    },

    {
        hotel: {
            id: 2,
            name: "Radisson Blu",
            address: "Mumbai",
            contact: "9876500000",
            rating: 4
        },
        hindex: 102,
        rateype: 2,
        rtselected: [
            {
                roomId: 202,
                roomType: "Suite Room",
                price: 5500,
                adults: 3,
                children: 2,
                available: true
            }
        ]
    },

    {
        hotel: {
            id: 3,
            name: "Royal Palace",
            address: "Patna",
            contact: "9123456780",
            rating: 3
        },
        hindex: 103,
        rateype: 1,
        rtselected: [
            {
                roomId: 203,
                roomType: "Single Room",
                price: 2000,
                adults: 1,
                children: 0,
                available: true
            }
        ]
    },

    {
        hotel: {
            id: 4,
            name: "Grand Hyatt",
            address: "Bangalore",
            contact: "9988776655",
            rating: 5
        },
        hindex: 104,
        rateype: 3,
        rtselected: [
            {
                roomId: 204,
                roomType: "Family Room",
                price: 7000,
                adults: 4,
                children: 2,
                available: false
            }
        ]
    },

    {
        hotel: {
            id: 5,
            name: "Sunrise Hotel",
            address: "Kolkata",
            contact: "9871112233",
            rating: 4
        },
        hindex: 105,
        rateype: 2,
        rtselected: [
            {
                roomId: 205,
                roomType: "Luxury Room",
                price: 4500,
                adults: 2,
                children: 1,
                available: true
            }
        ]
    },

    {
        hotel: {
            id: 6,
            name: "Ocean View",
            address: "Goa",
            contact: "9765432109",
            rating: 5
        },
        hindex: 106,
        rateype: 1,
        rtselected: [
            {
                roomId: 206,
                roomType: "Sea View Room",
                price: 8000,
                adults: 2,
                children: 2,
                available: true
            }
        ]
    },

    {
        hotel: {
            id: 7,
            name: "Mountain Inn",
            address: "Manali",
            contact: "9812345678",
            rating: 4
        },
        hindex: 107,
        rateype: 3,
        rtselected: [
            {
                roomId: 207,
                roomType: "Hill View Room",
                price: 5000,
                adults: 2,
                children: 1,
                available: false
            }
        ]
    },

    {
        hotel: {
            id: 8,
            name: "City Palace",
            address: "Jaipur",
            contact: "9900112233",
            rating: 5
        },
        hindex: 108,
        rateype: 2,
        rtselected: [
            {
                roomId: 208,
                roomType: "Premium Room",
                price: 6200,
                adults: 3,
                children: 1,
                available: true
            }
        ]
    },

    {
        hotel: {
            id: 9,
            name: "Green Leaf",
            address: "Chennai",
            contact: "9877001122",
            rating: 3
        },
        hindex: 109,
        rateype: 1,
        rtselected: [
            {
                roomId: 209,
                roomType: "Budget Room",
                price: 1800,
                adults: 2,
                children: 0,
                available: true
            }
        ]
    },

    {
        hotel: {
            id: 10,
            name: "Lake View Resort",
            address: "Udaipur",
            contact: "9998887776",
            rating: 5
        },
        hindex: 110,
        rateype: 2,
        rtselected: [
            {
                roomId: 210,
                roomType: "Lake View Suite",
                price: 9000,
                adults: 4,
                children: 2,
                available: true
            }
        ]
    }
];
