
const { randomInt } = require('crypto');

class PlaywrightUtils {


    static async proceedWithNewRecord(page) {

        await page.waitForLoadState();

        // Open Form Submissions
        await page.locator("h3[title='Form Submissions']").click();

        // Open search/filter dropdown
        await page.locator("//input[@placeholder='Search in Form Submissions']/parent::div/preceding-sibling::div").click();

        // Select Livestock records
        await page.locator("//button[text()='Livestock records']").click();

        // Search and proceed
        await page.locator("//input[@placeholder='Search in Form Submissions']").click();
        await page.keyboard.press("Enter");

        // Click Create New Submission
        await page.locator("span[title='Create New Submission']").click();

        // Select Livestock intake under Intake Forms
        const livestockOption = page.locator(
            "//div[normalize-space()='Intake Forms']/following-sibling::div[1]//*[normalize-space()='Livestock intake']"
        );

        await livestockOption.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await livestockOption.click();

        await page.waitForLoadState();

    }


     // Generate random alphanumeric sequence
    static generateRandomString(length) {
        if (!Number.isInteger(length) || length <= 0) {
            throw new Error("Length must be a positive integer");
        }

        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';

        for (let i = 0; i < length; i++) {
            result += characters.charAt(randomInt(characters.length));
        }

        return result;
    }

    // Generate random numeric sequence
    static generateRandomNumber(length) {
        if (!Number.isInteger(length) || length <= 0) {
            throw new Error("Length must be a positive integer");
        }

        let result = '';

        for (let i = 0; i < length; i++) {
            result += randomInt(0, 10).toString();
        }

        return result;
    }

    // Generate random capital letters
    static generateCapitalLetters(length) {
        if (!Number.isInteger(length) || length <= 0) {
            throw new Error("Length must be a positive integer");
        }

        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';

        for (let i = 0; i < length; i++) {
            result += characters.charAt(randomInt(characters.length));
        }

        return result;
    }


    static async selectEthiopianDate(page, dateInputLocator, date) {

        // Expected format: dd/mm/yyyy
        const [day, month, year] = date.split('/').map(Number);

        if (
            !Number.isInteger(day) ||
            !Number.isInteger(month) ||
            !Number.isInteger(year) ||
            day < 1 || day > 30 ||
            month < 1 || month > 13
        ) {
            throw new Error('Invalid Ethiopian date. Use dd/mm/yyyy');
        }

        // Open date picker
        await page.locator(dateInputLocator).click();

        const calendar = page.getByRole('dialog', { name: 'Calendar' });

        await calendar.waitFor({ state: 'visible', timeout: 10000 });

        // Select Ethiopian month
        await calendar.locator('select[aria-label="Month"]')
            .selectOption(String(month));

        // Select Ethiopian year
        await calendar.locator('select[aria-label="Year"]')
            .selectOption(String(year));

        // Select the required day
        const dayButton = calendar.locator('button:not([disabled])')
            .filter({ hasText: new RegExp(`^${day}$`) });

        await dayButton.waitFor({ state: 'visible', timeout: 10000 });
        await dayButton.click();
    }


    static async selectEthiopianDate1(dateInputLocator, date) {

        // Expected format: dd/mm/yyyy
        const [day, month, year] = date.split('/').map(Number);

        if (
            !Number.isInteger(day) ||
            !Number.isInteger(month) ||
            !Number.isInteger(year) ||
            day < 1 || day > 30 ||
            month < 1 || month > 13
        ) {
            throw new Error('Invalid Ethiopian date. Use dd/mm/yyyy');
        }

        // Open date picker
        await dateInputLocator.click();

        const calendar = dateInputLocator.page().getByRole('dialog', {
            name: 'Calendar'
        });

        await calendar.waitFor({ state: 'visible', timeout: 10000 });

        // Select Ethiopian month
        await calendar.locator('select[aria-label="Month"]')
            .selectOption(String(month));

        // Select Ethiopian year
        await calendar.locator('select[aria-label="Year"]')
            .selectOption(String(year));

        // Select required day
        const dayButton = calendar.locator('button:not([disabled])')
            .filter({ hasText: new RegExp(`^${day}$`) });

        await dayButton.waitFor({ state: 'visible', timeout: 10000 });
        await dayButton.click();
    }






    



    // Generate random alphanumeric sequence
    static generateRandomString(length) {
        if (!Number.isInteger(length) || length <= 0) {
            throw new Error("Length must be a positive integer");
        }

        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';

        for (let i = 0; i < length; i++) {
            result += characters.charAt(randomInt(characters.length));
        }

        return result;
    }

    // Generate random numeric sequence
    static generateRandomNumber(length) {
        if (!Number.isInteger(length) || length <= 0) {
            throw new Error("Length must be a positive integer");
        }

        let result = '';

        for (let i = 0; i < length; i++) {
            result += randomInt(0, 10).toString();
        }

        return result;
    }

    // Generate random capital letters
    static generateCapitalLetters(length) {
        if (!Number.isInteger(length) || length <= 0) {
            throw new Error("Length must be a positive integer");
        }

        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';

        for (let i = 0; i < length; i++) {
            result += characters.charAt(randomInt(characters.length));
        }

        return result;
    }


    static async selectEthiopianDate(page, dateInputLocator, date) {

        // Expected format: dd/mm/yyyy
        const [day, month, year] = date.split('/').map(Number);

        if (
            !Number.isInteger(day) ||
            !Number.isInteger(month) ||
            !Number.isInteger(year) ||
            day < 1 || day > 30 ||
            month < 1 || month > 13
        ) {
            throw new Error('Invalid Ethiopian date. Use dd/mm/yyyy');
        }

        // Open date picker
        await page.locator(dateInputLocator).click();

        const calendar = page.getByRole('dialog', { name: 'Calendar' });

        await calendar.waitFor({ state: 'visible', timeout: 10000 });

        // Select Ethiopian month
        await calendar.locator('select[aria-label="Month"]')
            .selectOption(String(month));

        // Select Ethiopian year
        await calendar.locator('select[aria-label="Year"]')
            .selectOption(String(year));

        // Select the required day
        const dayButton = calendar.locator('button:not([disabled])')
            .filter({ hasText: new RegExp(`^${day}$`) });

        await dayButton.waitFor({ state: 'visible', timeout: 10000 });
        await dayButton.click();
    }


    static async selectEthiopianDate1(dateInputLocator, date) {

        // Expected format: dd/mm/yyyy
        const [day, month, year] = date.split('/').map(Number);

        if (
            !Number.isInteger(day) ||
            !Number.isInteger(month) ||
            !Number.isInteger(year) ||
            day < 1 || day > 30 ||
            month < 1 || month > 13
        ) {
            throw new Error('Invalid Ethiopian date. Use dd/mm/yyyy');
        }

        // Open date picker
        await dateInputLocator.click();

        const calendar = dateInputLocator.page().getByRole('dialog', {
            name: 'Calendar'
        });

        await calendar.waitFor({ state: 'visible', timeout: 10000 });

        // Select Ethiopian month
        await calendar.locator('select[aria-label="Month"]')
            .selectOption(String(month));

        // Select Ethiopian year
        await calendar.locator('select[aria-label="Year"]')
            .selectOption(String(year));

        // Select required day
        const dayButton = calendar.locator('button:not([disabled])')
            .filter({ hasText: new RegExp(`^${day}$`) });

        await dayButton.waitFor({ state: 'visible', timeout: 10000 });
        await dayButton.click();
    }


}




module.exports = PlaywrightUtils;

