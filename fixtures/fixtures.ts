import { test as base } from '@playwright/test';
import { HomeliteLoginPage } from '../pages/homelite/HomeliteLoginPage';
import { loadAppTestData, loadCredentials, type AppTestData, type Credentials } from '../utils/loadTestData';

type Fixtures = {
  testData: AppTestData;
  credentials: Credentials;
  homeliteLoginPage: HomeliteLoginPage;
};

export const test = base.extend<Fixtures>({
  testData: async ({}, use) => {
    await use(loadAppTestData());
  },
  credentials: async ({}, use) => {
    await use(loadCredentials());
  },
  homeliteLoginPage: async ({ page, testData }, use) => {
    await use(new HomeliteLoginPage(page, testData.homelite.entryPath));
  },
});

export { expect } from '@playwright/test';
