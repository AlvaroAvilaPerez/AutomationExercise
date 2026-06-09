import { Locator, Page } from '@playwright/test';

export class ReservationFormSection {
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly phone: Locator;
    readonly reserveNowBtn: Locator;

    constructor(private page: Page) {      

        this.firstName = page.locator('input[name="firstname"]');
        this.lastName = page.locator('input[name="lastname"]');
        this.email = page.locator('input[name="email"]');
        this.phone = page.locator('input[name="phone"]');
        this.reserveNowBtn = page.locator('button:has-text("Reserve Now")');
    }

    async inputFirstName(firstName: string): Promise<void> {
        await this.firstName.fill(firstName);
    }

    async inputLastName(lastName: string): Promise<void> {
        await this.lastName.fill(lastName);
    }

    async inputEmail(email: string): Promise<void> {
        await this.email.fill(email);
    }

    async inputPhone(phone: string): Promise<void> {
        await this.phone.fill(phone);
    }

    async fillForm(data: {firstName: string; lastName: string; email: string; phone: string;}) {
        await this.inputFirstName(data.firstName);
        await this.inputLastName(data.lastName);
        await this.inputEmail(data.email);
        await this.inputPhone(data.phone);
    }

    async clickReserveNowButton(): Promise<void> {
        await this.reserveNowBtn.click();
    }

}