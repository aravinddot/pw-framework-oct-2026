import { Page, Locator, expect } from '@playwright/test'
import { dbConnection } from '../utils/dbUtils'

export class CommonPage {

    page: Page

    constructor(page: Page) {
        this.page = page
    }


    async verifyTheTextIsVisible(arr: string[]) {
        for(const text of arr) {
            await expect(this.page.getByText(text)).toBeVisible()
        }
    }

    async verifyTableHeaders(tableHeader: string[], expectedTableHeader: string[]) {
        for(let i = 0; i < expectedTableHeader.length; i++) {
            expect(tableHeader[i]).toBe(expectedTableHeader[i])
        }
    }

    async navigateViaHomePage(locator: string, expectedUrl: string) {
        await this.page.getByTestId(locator).click()
        await this.page.waitForURL(expectedUrl)
        await expect(this.page).toHaveURL(expectedUrl)
    }

    async getValuesFromDB(dbQuery: string) {
        const result = await dbConnection.query(dbQuery)
        return result.rows
    }


}