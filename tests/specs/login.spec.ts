import { test } from '../fixtures/fixtres';





test("Verify Test Cases page", { tag: ['@smoke', '@regression'] }, async ({ login,verifyTestCases }) => {
    await verifyTestCases.verifyTestCasesPage();

  

   
});
