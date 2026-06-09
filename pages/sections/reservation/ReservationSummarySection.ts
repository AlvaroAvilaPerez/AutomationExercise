import { Locator, Page } from '@playwright/test';

export class ReservationSummarySection {
    
    readonly roomPrice: Locator;
    readonly cleaningFee: Locator;
    readonly serviceFee: Locator;
    readonly totalPrice: Locator;
    readonly reserveNowBtn: Locator;

    constructor(private page: Page) {
        
        this.roomPrice = page.locator('div:has(> span:text("per night")) >> .text-primary');
        this.cleaningFee = page.locator('//div[.//span[contains(text(),"Cleaning fee")]]/span[last()]');
        this.serviceFee = page.locator('//div[.//span[text()="Service fee"]]/span[last()]');
        this.totalPrice = page.locator('//div[contains(@class,"fw-bold") and .//span[text()="Total"]]/span[last()]');
        this.reserveNowBtn = page.getByRole('button', { name: 'Reserve Now' });
    }

    getNumberNights(checkIn: string, checkOut: string): string {

        const start = new Date(checkIn.split('/').reverse().join('-'));
        const end = new Date(checkOut.split('/').reverse().join('-'));

        return String((end.getTime() - start.getTime()) / 86400000);
    }

    private extractNumber(value?: string | null): string {
        return String(Number(value?.replace(/[^\d.]/g, '').trim()));
    }

    async getRoomPrice(): Promise<string> {
        return this.extractNumber(await this.roomPrice.textContent());
    }

    async calculateRoomTotal(checkIn: string, checkOut: string): Promise<string> {

        const nights = Number(this.getNumberNights(checkIn, checkOut));
        const price = Number(await this.getRoomPrice());
        return String(nights * price);
    }

    async calculateFinalTotal( checkIn: string, checkOut: string, cleaningFee: string, serviceFee: string): Promise<string> {

        const roomTotal = Number(await this.calculateRoomTotal(checkIn, checkOut));
        const finalTotal =  roomTotal + Number(cleaningFee) + Number(serviceFee);
        return String(finalTotal);
    }

    async getCleaningFee(): Promise<string> {
        return this.extractNumber(await this.cleaningFee.textContent());
    }

    async getServiceFee(): Promise<string> {
        return this.extractNumber(await this.serviceFee.textContent());
    }

    async getDisplayedTotal(): Promise<string> {
        return this.extractNumber(await this.totalPrice.textContent());
    }

    async clickReserveNowBtnButton(): Promise<void> {
        await this.reserveNowBtn.click();
    }
}