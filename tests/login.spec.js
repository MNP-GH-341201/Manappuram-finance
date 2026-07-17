// tests/login.spec.js

const { test, expect } = require("@playwright/test");
const { readExcel } = require("../utilis/excelReader");
const { updateResult } = require("../utilis/excelWriter");

const excelFile = "./testData/Playwright_Login_TestCases (1).xlsx";

const testData = readExcel(
  excelFile,
  "Login_TestCases"
);

test.desccribe.configure({ mode: "serial" });

testData.forEach((data, index) => {

  test(`${index + 1}. ${data.TCID} - ${data.Scenario}`, async ({ page }) => {

    try {

      console.log(data);

      await page.goto(
        "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
      );

      await page.waitForLoadState("networkidle");

      await page
        .getByPlaceholder("Username")
        .fill(String(data.Username || ""));

      await page
        .getByPlaceholder("Password")
        .fill(String(data.Password || ""));

      await page
        .getByRole("button", { name: "Login" })
        .click();

      if (data.ExpectedResult === "Pass") {

        await expect(page).toHaveURL(
          /dashboard/
        );

        updateResult(
          excelFile,
          data.TCID,
          "PASS"
        );

      } else {

        await expect(
          page.locator(".oxd-alert-content-text")
        ).toBeVisible();

        updateResult(
          excelFile,
          data.TCID,
          "PASS"
        );
      }

    } catch (error) {

      updateResult(
        excelFile,
        data.TCID,
        "FAIL"
      );

      throw error;
    }

  });

});