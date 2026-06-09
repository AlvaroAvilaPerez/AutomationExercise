import { Page } from '@playwright/test';
import { ReservationFormSection } from '../pages/sections/reservation/ReservationFormSection';
import { NetworkHelper } from '../helpers/NetworkHelper';

export class ReservationFlow {

    private readonly networkHelper: NetworkHelper;

    constructor(
        private readonly form: ReservationFormSection,
        private readonly page: Page
    ) {
        this.networkHelper = new NetworkHelper(page);
    }

    async submitReservation(data: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    }): Promise<void> {

        await this.form.fillForm(data);
        await this.form.clickReserveNowButton();
    }

    async submitReservationAndReturnStatus(data: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    }): Promise<number> {

        return await this.networkHelper.getResponseStatus(
            '/booking',
            async () => {
                await this.form.fillForm(data);
                await this.form.clickReserveNowButton();
            }
        );
    }
}