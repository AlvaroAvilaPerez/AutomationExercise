import { expect, Page } from '@playwright/test';

export class BasePage {
    constructor(protected readonly page: Page) {}

    async navigate(url: string): Promise<void> {
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    }

    async getResponseStatus(urlPart: string, action: () => Promise<void>): Promise<string> {
        const responsePromise = this.page.waitForResponse(response => 
            response.url().includes(urlPart)
        );

        await action();

        const response = await responsePromise;
        return response.status().toString();
    }
}