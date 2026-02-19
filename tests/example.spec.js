// @ts-check
import { test, expect } from '@playwright/test';




test(' Browser ',async ({browser})=>{
  const context = await browser.newContext();
  const page = await browser.newPage();
  await page.goto("https://www.google.com");

  // getting the title
  const pageTitle = page.title;

  // checking if the title is as expected
  await expect(page).toHaveTitle("Google");


  //locators

  await page.locator("#APjFqb").fill("Pooja Hegde");

  await page.locator(".gNO89b").first().click();
  await page.pause();
}) 

test(' Page Fixtures ', async ({page}) =>{
  await page.goto("https://youtu.be/sTfl_FCMX4g?si=yJ1Vlp1Hfpj8WOcx");
})



//dropdown testing
test('DropDown testing' , async ({page})=>{
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const userName = page.locator('#username');
  const signInBtn = page.locator('#signInBtn');

  await userName.fill('Tony Stark');
  await page.locator('#password').fill('123');
  const DropDown = page.locator('select.form-control');
  await DropDown.selectOption('teach');


  const radio = page.locator('.radiotextsty').nth(1);
  await radio.click();
  await page.locator('#okayBtn').click();
 
  await page.locator('#terms').click();
   expect(await page.locator('#terms').isChecked()).toBeTruthy();

  await signInBtn.click();


  page.pause();
})



test('Side Windows Testing', async({browser})=>{

  const context = await browser.newContext();
  const page = await context.newPage();
  await  page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const documentLink = page.locator('.blinkingText');
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),
  ])

  const text =  newPage.locator('.red');
  const text2 = await text.textContent();
  // @ts-ignore
  const textArray = text2.split("@");

  const username = textArray[1].split(" ")[0];

  await page.locator('#username').fill(username);
  console.log(await page.locator('#username').inputValue());
 
})




test.only('Add to Cart and Place Order', async({page})=>{
  const email = 'anshik@gmail.com';
  const productName = 'ZARA COAT 3';
  const products = page.locator('.card-body');// executes only when .count() methods are called
  await page.goto("https://rahulshettyacademy.com/client");
  await page.locator("#userEmail").fill(email);
  await page.locator('#userPassword').fill('Iamking@000');
  await page.locator("[value='Login']").click();
  await page.waitForLoadState('networkidle');
  await page.locator('.card-body b').first().waitFor();

  const titles = await page.locator('.card-body b').allTextContents();
  console.log(titles);


  //Add to cart
  for(let i = 0; i  < (await products.count()) ; i++) {
    if(await products.nth(i).locator('b').textContent() == productName) {
      await products.nth(i).locator('text= Add to cart').click();
      break;
    }
  }

  await page.locator("[routerlink*='cart']").click();// opens cart

   await expect(page.locator("h3:has-text('ZARA COAT 3')")).toBeVisible();
  //expect(bool).toBeTruthy();


  await page.locator('text=Checkout').click();

  await page.getByPlaceholder('Select Country').pressSequentially('ind',{delay:150})

  const dropdown =  page.locator('.ta-results');
  await dropdown.waitFor();

  const optionsCount = await page.locator('button').count();

  for(let i = 0 ; i < optionsCount ; i++) {
    const text = await page.locator('button').nth(i).textContent();

    if(text === ' India') {
      await page.locator('button').nth(i).click();
      break;
    }
  }

  

  expect(page.locator(".user__name [type='text']").first()).toHaveText(email);



  await page.locator(".action__submit").click();
  await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
  const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
  console.log(orderId);



  await page.locator("button[routerlink*='myorders']").click();
  await page.locator('tbody').waitFor();

  const rows = page.locator("tbody tr");
  for(let i = 0 ; i < await rows.count() ; i++) {
    const text = await rows.nth(i).locator("th").textContent();
    if(text === orderId) {
       await  rows.nth(i).locator("button").first().click();
       break;
    }
  }
  // const orderIdDetails = await page.locator(".col-text").textContent();
  // expect(orderId.includes(orderIdDetails)).toBeTruthy();
})

 
test('Playwright Special locators', async ({ page }) => {
  
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", {name: 'Submit'}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link",{name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
 
    //locator(css)
 
});
 
 
 
test("Calendar validations",async({page})=>
{
 
    const monthNumber = "6";
    const date = "15";
    const year = "2027";
    const expectedList = [monthNumber,date,year];
    
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();
 
    const inputs =  page.locator('.react-date-picker__inputGroup__input')
 
    for(let i =0; i<expectedList.length;i++)
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedList[i]);
 
    }
})



















 
// test('@Webst Client App login', async ({ page }) => {
//    //js file- Login js, DashboardPage
//    const email = "anshika@gmail.com";
//    const productName = 'ZARA COAT 3';
//    const products = page.locator(".card-body");
//    await page.goto("https://rahulshettyacademy.com/client");
//    await page.locator("#userEmail").fill(email);
//    await page.locator("#userPassword").fill("Iamking@000");
//    await page.locator("[value='Login']").click();
//    await page.waitForLoadState('networkidle');
//    await page.locator(".card-body b").first().waitFor();
//    const titles = await page.locator(".card-body b").allTextContents();
//    console.log(titles); 
//    const count = await products.count();
//    for (let i = 0; i < count; ++i) {
//       if (await products.nth(i).locator("b").textContent() === productName) {
//          //add to cart
//          await products.nth(i).locator("text= Add To Cart").click();
//          break;
//       }
//    }
 
//    await page.locator("[routerlink*='cart']").click();
//    //await page.pause();
 
//    await page.locator("div li").first().waitFor();
//    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//    expect(bool).toBeTruthy();
//    await page.locator("text=Checkout").click();
 
//   await page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
//    const dropdown = page.locator(".ta-results");
//    await dropdown.waitFor();
//    const optionsCount = await dropdown.locator("button").count();
//    for (let i = 0; i < optionsCount; ++i) {
//       const text = await dropdown.locator("button").nth(i).textContent();
//       if (text === " India") {
//          await dropdown.locator("button").nth(i).click();
//          break;
//       }
//    }
 
//    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
//    await page.locator(".action__submit").click();
//    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
//    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
//    console.log(orderId);
 
//    await page.locator("button[routerlink*='myorders']").click();
//    await page.locator("tbody").waitFor();
//    const rows = await page.locator("tbody tr");
 
 
//    for (let i = 0; i < await rows.count(); ++i) {
//       const rowOrderId = await rows.nth(i).locator("th").textContent();
//       if (orderId.includes(rowOrderId)) {
//          await rows.nth(i).locator("button").first().click();
//          break;
//       }
//    }
//    const orderIdDetails = await page.locator(".col-text").textContent();
//    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
// });

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
