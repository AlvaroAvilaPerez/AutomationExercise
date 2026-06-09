import { expect, Locator, Page } from '@playwright/test';

export class Assertions {
    constructor(private page: Page) {}


    async assertVisible(locator: Locator, message?: string): Promise<void> {
        await expect.soft(locator, { message }).toBeVisible(); 
    }

    async assertNotVisible(locator: Locator, message?: string): Promise<void> {
        await expect.soft(locator, { message }).toBeHidden();
    }

    async assertText(locator: Locator, text: string | RegExp, message?: string): Promise<void> {
        await expect.soft(locator, { message }).toContainText(text);
    }

    async assertUrl(expectedUrl: string | RegExp, message?: string): Promise<void> {
        await expect.soft(this.page, { message }).toHaveURL(expectedUrl);
    }

    assertEqual<T>(actual: T, expected: T, message?: string): void {
        expect.soft(actual, message).toBe(expected);
    }

    assertTrue(value: boolean, message?: string): void {
        expect.soft(value, message).toBe(true); 
    }

    assertFalse(value: boolean, message?: string): void {
        expect.soft(value, message).toBe(false);
    }
}