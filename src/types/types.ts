import type { Page } from '@playwright/test'

export type GridSection = [string, string, string, string]

export type LoginFixtures = {
    pageWithLogin: Page
    pageWithLoginAdminUser: Page
}