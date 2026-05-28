
export interface Hotel {
    id: number;
    name: string;
    address: string;
    contact: string;
    rating: number
}

export interface rtselected {
    roomId: number;
    roomType: string;
    price: number,
    adults: number,
    children: number,
    available: boolean
}

export interface hotelBookings {
    hotel: Hotel;
    hindex: number;
    rateype:number
    rtselected: rtselected[]
}