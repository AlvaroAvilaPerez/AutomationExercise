import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';

export class HeaderComponent extends BasePage {

    readonly bookingSection: Locator;
    readonly navbar: Locator;
    
    constructor(page: Page) {
        super(page);
        
        this.navbar = page.locator('#navbarNav');
        this.bookingSection = page.locator('#booking');
    //    this.bookingLink = this.navbar.getByRole('link', { name: 'Booking' });
    //    this.roomsLink = this.navbar.getByRole('link', { name: 'Rooms' });
    }

//    async goToRooms(): Promise<void> {
//        await this.roomsLink.click();
//    }

//    async goToBooking(): Promise<void> {
//        await this.bookingLink.click();
//    }

    async goToBookingSection(): Promise<void> {
        await this.bookingSection.scrollIntoViewIfNeeded();
    }
}