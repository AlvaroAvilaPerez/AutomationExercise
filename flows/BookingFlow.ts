import { HomePage } from '../pages/HomePage';

export class BookingFlow {

    constructor(private home: HomePage) {}

    async searchAndSelectRoom(checkIn: string, checkOut: string, type: string) {

        await this.home.header.goToBookingSection();
        await this.home.booking.searchAvailability(checkIn, checkOut);
        await this.home.rooms.bookRoom(type);
    }

    async searchRoom(checkIn: string, checkOut: string) {

        await this.home.header.goToBookingSection();
        await this.home.booking.searchAvailability(checkIn, checkOut);
    }
}