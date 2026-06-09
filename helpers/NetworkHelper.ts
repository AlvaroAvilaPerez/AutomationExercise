import { Page, Response } from '@playwright/test';

export class NetworkHelper {

    constructor(private readonly page: Page) {}

    async getResponseStatus(
        urlPart: string,
        action: () => Promise<void>,
        method: string = 'POST'
    ): Promise<number> {

        const responsePromise = this.page.waitForResponse(
            (response: Response) =>
                response.url().includes(urlPart) &&
                response.request().method() === method
        );

        await action();

        const response = await responsePromise;

        return response.status();
    }
}