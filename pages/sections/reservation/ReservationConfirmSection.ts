import { Locator, Page } from '@playwright/test';

export class ReservationConfirmSection {

    readonly bookingConfirmedMessage: Locator;
    readonly bookingDates: Locator;
    readonly returnHomeButton: Locator;

    constructor(private page: Page) {

        this.bookingConfirmedMessage = page.locator('(//div[contains(@class, "card-body")]/p)[1]');
        this.bookingDates = page.locator('p.text-center strong');
        this.returnHomeButton = page.locator('a:has-text("Return home")');
    }

    async getConfirmationMessage(): Promise<string> {
        return (await this.bookingConfirmedMessage.textContent()) ?? '';
    }

    async getReservationDates(): Promise<string> {
        return (await this.bookingDates.textContent()) ?? '';
    }

    async splitReservationDates(): Promise<string[]> {
        const dates = await this.getReservationDates();
        return dates.split(' - ');
    }

    async getCheckInDate(): Promise<string> {
        const [checkIn] = await this.splitReservationDates();
        return String(checkIn);
    }

    async getCheckOutDate(): Promise<string> {
        const [, checkOut] = await this.splitReservationDates();
        return String(checkOut);
    }

    async formatDateForConfirmation(date: string): Promise<string> {
        const [day, month, year] = date.split('/');

        const cleanDay = day.padStart(2, '0');
        const cleanMonth = month.padStart(2, '0');

        return `${year}-${cleanMonth}-${cleanDay}`;
    }

    async clickReturnHomeButton(){        
        await this.returnHomeButton.click();
    }
}