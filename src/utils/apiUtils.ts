import { Page, expect, APIRequestContext } from '@playwright/test'

export class APIUtils {

      request: APIRequestContext

      constructor(request: APIRequestContext) {
           this.request = request
       }

       async getMethod(endPoint: string) {
        const response = await this.request.get(endPoint)
        expect(response.status()).toBe(200)
        expect(response.statusText()).toBe('OK')
        const body = await response.json()
        return body
       }

}