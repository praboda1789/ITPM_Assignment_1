const { test, expect } = require('@playwright/test');

async function convertAndAssert(page, input, expectedSinhalaPart) {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');
  await inputBox.fill(input);
  await page.waitForTimeout(2000);

  const pageText = await page.locator('body').innerText();
  expect(pageText).toContain(expectedSinhalaPart);
}

/* =========================
   POSITIVE FUNCTIONAL (24)
========================= */

test('Pos_Fun_0001 Simple present sentence', async ({ page }) => {
  await convertAndAssert(page, 'mama vaeda karanavaa', 'මම');
});

test('Pos_Fun_0002 Future sentence', async ({ page }) => {
  await convertAndAssert(page, 'api heta yamu', 'අපි');
});

test('Pos_Fun_0003 Past tense with English word', async ({ page }) => {
  await convertAndAssert(page, 'mama iiyee office giyaa', 'ගියා');
});

test('Pos_Fun_0004 Interrogative sentence', async ({ page }) => {
  await convertAndAssert(page, 'oyaa enavadha', 'එන');
});

test('Pos_Fun_0005 Imperative polite request', async ({ page }) => {
  await convertAndAssert(page, 'karuNaakaralaa eeka dhenna', 'දෙන්න');
});

test('Pos_Fun_0006 Negative sentence', async ({ page }) => {
  await convertAndAssert(page, 'mata eeka epaa', 'එපා');
});

test('Pos_Fun_0007 Compound sentence', async ({ page }) => {
  await convertAndAssert(page, 'mama yanna hadhanavaa namuth vahinavaa', 'නමුත්');
});

test('Pos_Fun_0008 Complex conditional', async ({ page }) => {
  await convertAndAssert(page, 'oyaa enavaanam api yamu', 'නම්');
});

test('Pos_Fun_0009 Slang language', async ({ page }) => {
  await convertAndAssert(page, 'ela machan hari', 'මචං');
});

test('Pos_Fun_0010 Joined words', async ({ page }) => {
  await convertAndAssert(page, 'mamagedharayanavaa', 'ගෙදර');
});

test('Pos_Fun_0011 Repeated words emphasis', async ({ page }) => {
  await convertAndAssert(page, 'tika tika karanna', 'ටික');
});

test('Pos_Fun_0012 English brand term', async ({ page }) => {
  await convertAndAssert(page, 'mata Zoom meeting ekak thiyenavaa', 'Zoom');
});

test('Pos_Fun_0013 Place name', async ({ page }) => {
  await convertAndAssert(page, 'api Kandy yamu', 'Kandy');
});

test('Pos_Fun_0014 Time format', async ({ page }) => {
  await convertAndAssert(page, 'meeting eka 7.30 AM', '7.30');
});

test('Pos_Fun_0015 Currency format', async ({ page }) => {
  await convertAndAssert(page, 'mata Rs. 5000 onee', '5000');
});

test('Pos_Fun_0016 Multiple spaces', async ({ page }) => {
  await convertAndAssert(page, 'mama   gedhara   inne', 'ගෙදර');
});

test('Pos_Fun_0017 Multi-line input', async ({ page }) => {
  await convertAndAssert(page, 'mama gedhara inne\no yaa enavadha', 'ඉන්නේ');
});

test('Pos_Fun_0018 Pronoun plural', async ({ page }) => {
  await convertAndAssert(page, 'api karamu', 'අපි');
});

test('Pos_Fun_0019 Polite long request', async ({ page }) => {
  await convertAndAssert(page, 'puLuvannam mata email ekak evanna', 'email');
});

test('Pos_Fun_0020 Slang + English mix', async ({ page }) => {
  await convertAndAssert(page, 'adoo meeting eka late nam WhatsApp karanna', 'WhatsApp');
});

test('Pos_Fun_0021 Long paragraph', async ({ page }) => {
  await convertAndAssert(
    page,
    'mama gedhara inne heta api office yanna hadhanavaa namuth vahinavaa saha traffic thiyenavaa',
    'office'
  );
});

test('Pos_Fun_0022 Abbreviation handling', async ({ page }) => {
  await convertAndAssert(page, 'OTP eka evanna', 'OTP');
});

test('Pos_Fun_0023 Date format', async ({ page }) => {
  await convertAndAssert(page, 'api 2026-05-21 enavaa', '2026');
});

test('Pos_Fun_0024 Question with emphasis', async ({ page }) => {
  await convertAndAssert(page, 'hari hari oyaa enne', 'ඔයා');
});

/* =========================
   NEGATIVE FUNCTIONAL (9)
========================= */

test('Neg_Fun_0025 Misspelled input', async ({ page }) => {
  await convertAndAssert(page, 'mam gedhar yanva', 'ම');
});

test('Neg_Fun_0026 Only punctuation', async ({ page }) => {
  await convertAndAssert(page, '!!!', '!');
});

test('Neg_Fun_0027 Symbols mixed', async ({ page }) => {
  await convertAndAssert(page, 'mama $$$ yanna', '$');
});

test('Neg_Fun_0028 Random characters', async ({ page }) => {
  await convertAndAssert(page, 'xzyqwe', 'x');
});

test('Neg_Fun_0029 Repeated words overload', async ({ page }) => {
  await convertAndAssert(page, 'mama enna enna enna enna', 'එන්න');
});

test('Neg_Fun_0030 Numbers only', async ({ page }) => {
  await convertAndAssert(page, '123456', '123');
});

test('Neg_Fun_0031 Excess punctuation', async ({ page }) => {
  await convertAndAssert(page, 'mama enavaa???!!!', '?');
});

test('Neg_Fun_0032 Nonsense extension', async ({ page }) => {
  await convertAndAssert(page, 'mama enavavavav', 'මම');
});

test('Neg_Fun_0033 Empty lines', async ({ page }) => {
  await convertAndAssert(page, 'mama enavaa\n\n\n', 'මම');
});

/* =========================
   UI TEST (1)
========================= */

test('Pos_UI_0034 Clear input clears output', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const inputBox = page.locator('textarea');

  await inputBox.fill('mama gedhara yanavaa');
  await page.waitForTimeout(1500);
  await inputBox.fill('');

  const pageText = await page.locator('body').innerText();
  expect(pageText).not.toContain('ගෙදර');
});


