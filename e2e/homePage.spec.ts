import { test } from '../src/config/fixtures'
import { HomePage } from '../src/pages/homePage'
import { homePageGridSection, upcomingDeliveriesTableHeaders } from '../src/constants/constants'
import query from '../src/query/query.json'

const { products } = query

test.describe('Home Page Tests', () => {

    let homePage: HomePage

    test.beforeEach(async ({pageWithLogin})=> {
        homePage = new HomePage(pageWithLogin)
    })

    test('Verify Farm Overview & Buttons should be visible properly', async () => {
        await homePage.verifyHomePage()
    })

    test('Verify Homepage Grid section is visible', async () => {
        await homePage.verifyTheTextIsVisible(homePageGridSection)
    })

    test('Verify Upcoming Deliveries Table headers are visible', async () => {
        const tableHeaders = await homePage.getTableHeaderValue()
        console.log(tableHeaders)
        await homePage.verifyTableHeaders(tableHeaders, upcomingDeliveriesTableHeaders)

    })

    test.only('DB', async()=> {
        const rows = await homePage.getValuesFromDB(products)
        console.log(rows)
    })



})