
export interface IGrowingBatches {
    loadingIconDisappears(): Promise<void>
    grabRowCount(): Promise<string>
    verifyTableCount(dropdownCount: string): Promise<void>
    verifyTableStatus(status: string, expectedStatus: string): Promise<void>
}