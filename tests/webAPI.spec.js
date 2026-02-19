import {test , expect , request} from "@playwright/test";

const loginData = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
let token;
test.beforeAll( async ()=>{
    const apiRequest =  await request.newContext({ignoreHTTPSErrors:true});
    const loginPayLoad = await apiRequest.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {data:loginData}
    );
     expect(loginPayLoad.ok()).toBeTruthy();
     const loginJson = await loginPayLoad.json();
     token = loginJson.token;
     console.log(loginJson.token);
});







test.only('Add to Cart and Place Order', async({page})=>{
  await page.addInitScript(value=>{
    window.localStorage.setItem('token',value)
  },token);

  const email = 'anshika@gmail.com';
  const productName = 'ZARA COAT 3';
 
  await page.goto("https://rahulshettyacademy.com/client");
   const products = page.locator('.card-body');// executes only when .count() methods are called
  // await page.locator("#userEmail").fill(email);
  // await page.locator('#userPassword').fill('Iamking@000');
  // await page.locator("[value='Login']").click();
  // await page.waitForLoadState('networkidle');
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