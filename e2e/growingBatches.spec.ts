import { test } from '../src/config/fixtures'
import { GrowingBatchesPage } from '../src/pages/growingBatches'
import { sideBarItem, sideBarLocator } from '../src/constants/constants'
import { APIUtils } from '../src/utils/apiUtils'

test.describe('Growing Batches Tests', () => {

    let growingBatches: GrowingBatchesPage
    let apiUtils: APIUtils
    
        test.beforeEach(async ({pageWithLogin, request})=> {
            growingBatches = new GrowingBatchesPage(pageWithLogin)
            apiUtils = new APIUtils(request)
        })
    

    test('Verify Growing Batches table records count', async()=> {
        await growingBatches.navigateViaHomePage(sideBarItem.growingBatches.locator, sideBarItem.growingBatches.expectedUrl)
        await growingBatches.verifyTableCount('100')
    })


    test('Verify Table Status', async()=> {
        await growingBatches.navigateViaHomePage(sideBarLocator.growingBatches, sideBarItem.growingBatches.expectedUrl)
        await growingBatches.verifyTableStatus("READY_TO_HARVEST", "Ready To Harvest")
    })


    test('Get Method', async()=> {
        const res = await apiUtils.getMethod('https://automationexercise.com/api/productsList')
        console.log(res)
    })


})