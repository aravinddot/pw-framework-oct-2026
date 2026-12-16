import { Page, Locator } from '@playwright/test'


export class LoginPage {

    page: Page
    url: string
    userNameValue: string
    passwordValue: string
    userName: Locator
    password: Locator
    loginBtn: Locator
    farmOverview: Locator

    constructor(page: Page) {
        this.page = page
        this.url = process.env.URL || ''
        this.userNameValue = process.env.USER_NAME || ''
        this.passwordValue = process.env.PASS_WORD || ''
        this.userName = page.getByTestId('connect-username-input')
        this.password = page.getByTestId('connect-password-input')
        this.loginBtn = page.getByTestId('connect-button-button-2')
        this.farmOverview = page.getByTestId('page-heading-h1')
    }



    async applicationLogin() {
        await this.page.goto(this.url)
        await this.userName.fill(this.userNameValue)
        await this.password.fill(this.passwordValue)
        await this.loginBtn.click()
        await this.farmOverview.waitFor({ state: 'visible' })
    }





}