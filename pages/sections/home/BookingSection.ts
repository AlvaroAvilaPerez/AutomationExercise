import { Page, Locator } from '@playwright/test';

export class BookingSection {
    readonly checkIn: Locator;
    readonly checkOut: Locator;
    readonly checkAvailabilityBtn: Locator;

    constructor(page: Page) {
        this.checkIn = page.locator('#booking .react-datepicker-wrapper input').first();     
        this.checkOut = page.locator('#booking .react-datepicker-wrapper input').last();
        this.checkAvailabilityBtn = page.getByRole('button', { name: 'Check Availability'});
    }

    async setDates(checkIn: string, checkOut: string): Promise<void> {
        await this.checkIn.clear();
        await this.checkIn.fill(checkIn);
        await this.checkIn.press('Enter');
        
        await this.checkOut.clear();
        await this.checkOut.fill(checkOut);
        await this.checkOut.press('Enter');
    }

    async searchAvailability(checkIn: string, checkOut: string): Promise<void> {
        await this.setDates(checkIn, checkOut);
        await this.checkAvailabilityBtn.click();
    }
}