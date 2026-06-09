import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ReservationSummarySection } from '../pages/sections/reservation/ReservationSummarySection';
import { ReservationFormSection } from '../pages/sections/reservation/ReservationFormSection';
import { ReservationConfirmSection } from '../pages/sections/reservation/ReservationConfirmSection';
import { Assertions } from '../assertions/Assertions';
import { Environment } from '../core/Environment';

type MyFixtures = {
    home: HomePage;
    summary: ReservationSummarySection;
    form: ReservationFormSection;
    confirm: ReservationConfirmSection;
    assertions: Assertions;
};

export const test = base.extend<MyFixtures>({
    page: async ({ page }, use) => {

        await page.setViewportSize({ 
            width: 1920, 
            height: 1080 
        }); 
        
        await use(page);
    },

    home: async ({ page }, use) => {
        const home = new HomePage(page);

        await home.open(Environment.baseUrl);
        
        await use(home);
    },

    summary: async ({ page }, use) => {
        await use(new ReservationSummarySection(page));
    },

    form: async ({ page }, use) => {
        await use(new ReservationFormSection(page));
    },

    confirm: async ({ page }, use) => {
        await use(new ReservationConfirmSection(page));
    },

    assertions: async ({ page }, use) => {
        await use(new Assertions(page));
    }
    
});

export { expect } from '@playwright/test';