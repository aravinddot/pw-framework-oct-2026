import {test as baseTest } from '@playwright/test'
import { LoginFixtures } from '../types/types'
import { LoginPage } from '../pages/loginPage'


export const test = baseTest.extend<LoginFixtures>({
    pageWithLogin: async ({page}, use)=> {
        const loginPage = new LoginPage(page)
        await loginPage.applicationLogin()
        await use(page)
    },

     pageWithLoginAdminUser: async ({page}, use)=> {
        const loginPage = new LoginPage(page)
        await loginPage.applicationLogin()
        await use(page)
    }
})