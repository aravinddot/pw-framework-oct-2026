import { Page, expect } from '@playwright/test'
import { CommonPage } from './commonPage'
import { IGrowingBatches } from '../types/interface'

export class GrowingBatchesPage extends CommonPage implements IGrowingBatches {

    constructor(page: Page) {
        super(page)
        this.page = page
    }

    async loadingIconDisappears() {
        await this.page.getByTestId('empty-empty-icon-div').first().waitFor({ state: 'detached' })
    }

    async grabRowCount() {
        const rows = await this.page.getByTestId('records-records-span-batches').innerText()
        const rowCount = rows.split(' ')[0]
        return rowCount
    }

    async verifyTableCount(dropdownCount: string) {
        await this.loadingIconDisappears()
        const rowCount = await this.grabRowCount()
        await this.page.getByTestId('records-page-size-select-batches').selectOption(dropdownCount)
        await this.loadingIconDisappears()
        for(let i = 0; i < Number(rowCount); i++) {
            await this.page.locator(`[row-index="${i}"]`).scrollIntoViewIfNeeded()
            await this.page.locator(`[row-index="${i}"]`).waitFor({state: 'visible'})
            await expect(this.page.locator(`[row-index="${i}"]`)).toBeVisible()
        }
    }


    async verifyTableStatus(status: string, expectedStatus: string) {
        await this.loadingIconDisappears()
        await this.page.getByTestId('records-filter-status-select-batches').selectOption(status)
        await this.loadingIconDisappears()
        const rowCount = await this.grabRowCount()
        for(let i = 0; i < Number(rowCount); i++) {
            const grabbedValue = await this.page.locator(`[row-index="${i}"] [col-id="6"]`).innerText()
            expect(grabbedValue).toBe(expectedStatus)
        }
    }


}