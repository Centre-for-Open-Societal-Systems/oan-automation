import { test, expect } from '@playwright/test';
const PlaywrightUtils = require('../utils/PlaywrightUtils');
const StaffPortalLogin = require('../pageobjects/StaffPortalLogin');
const OpenG2P = require('../pageobjects/OpenG2P');
const LivestockRegistry = require('../pageobjects/LivestockRegistry');
const testData = require('../testData/TestData');
require('dotenv').config();

const username = process.env.ADMIN_USERNAME;
const password = process.env.ADMIN_PASSWORD;

test("Update Livestock Record", async ({ context, page }) => {


    let livestockRegistry = new LivestockRegistry(page);

    const staffportalLogin = new StaffPortalLogin(context, page);
    await staffportalLogin.validLogin(username, password);
    const newPage = await livestockRegistry.openLivestockRegistry();
    const livestockRegistry1 = new LivestockRegistry(newPage);
    await livestockRegistry1.openLivestockRecords();
    await livestockRegistry1.updateLivestocRecord(testData.updateLivestockRecord.livestockID,
        testData.updateLivestockRecord.tab,
        testData.updateLivestockRecord.section,
        testData.updateLivestockRecord.earTag,
        testData.updateLivestockRecord.attribute,
        testData.updateLivestockRecord.value);

});


test("Ear tag replacement", async ({ context, page }) => {

    let livestockRegistry = new LivestockRegistry(page);

    const staffportalLogin = new StaffPortalLogin(context, page);
    await staffportalLogin.validLogin(username, password);
    const newPage = await livestockRegistry.openLivestockRegistry();
    const livestockRegistry1 = new LivestockRegistry(newPage);
    await livestockRegistry1.openLivestockRecords();
    await livestockRegistry1.addEarTagReplacement(testData.earTagReplacement.farmerIDorLivestockID,
        testData.earTagReplacement.oldEarTag,
        testData.earTagReplacement.newEarTag,
        testData.earTagReplacement.reasonForReplacement,
        testData.earTagReplacement.dateOfRetagging);


});