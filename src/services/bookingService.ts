import apiClient from "../lib/apiClient";

export interface Barber {
    id: number;
    name: string;
    email: string;
    phone: string;
    picture: string;
    isAvailable: boolean;
    isPremium: boolean;
}

export interface BookingUser {
    id: number;
    username: string;
    phone: string;
}

export interface Service {
    id: number;
    name: string;
    description: string;
    duration: string;
    basePrice: string;
    discountPrice: string;
    premiumPrice: string;
}

export interface Package {
    id: number;
    packageName: string;
    totalPrice: string;
    discountedPrice: string;
    totalDuration: string;
}

export interface Booking {
    id: number;
    status: string;
    createdAt: string;
    updatedAt: string;
    token: string;
    barberId: number;
    userId: number;
    bookingStatus: string;
    barber: Barber;
    user: BookingUser;
    services: Service[];
    packages: Package[];
}

export interface BookingsResponse {
    statusCode: number;
    data: Booking[];
    message: string;
    success: boolean;
    page: number;
    total: number;
    lastPage: number;
}

export const fetchBookings = async (): Promise<BookingsResponse> => {
    const response = await apiClient.get<BookingsResponse>("/bookings");
    return response.data;
};
