

describe('mohaymen test',function(){

before('visit_site',function(){

    cy.visit('https://www.booking.com/');
    cy.wait(3000);
    // check header exist
cy.get('div[data-testid="hero-banner-solid-bg-desktop"]').should('be.exist')
.and ('be.visible');

//cy.dismissPopupIfExists();

  // find pop
   cy.get('body').then($body => {
    const $modal = $body.find('button[aria-label="Dismiss sign-in info."]:visible');
    if ($modal.length > 0) {
      cy.log('مدال پیدا شد، در حال بستن...');
      // فقط در صورتی که وجود دارد کلیک می‌کند
      cy.wrap($modal).click({ force: true });
    } else {
      cy.log('مدالی نمایش داده نشد');
    }
  });


})



//try selected

it('select TRY',function(){

cy.get('button[data-testid="header-mobile-menu-button"]').click({force: true});
cy.get('div[data-testid="header-mobile-menu-modal"]').should('be.exist').and('be.visible');
//click on btn money
cy.get('div[data-testid="header-mobile-menu-modal"]').find('button[data-testid="header-mobile-menu-currency-picker-menu-item"]').click();
cy.get('div[data-testid="header-mobile-menu-currency-picker-modal"]').should('be.exist').and('be.visible')
//click on try
//[data-testid="All currencies"]  data-testid="selection-item"
cy.get('div[data-testid="All currencies"]').find('button[data-testid="selection-item"]').contains("TRY").click({force: true});

cy.wait(1000)
//check try selected
cy.get('button[data-testid="header-mobile-menu-button"]').click({force: true});
cy.get('div[data-testid="header-mobile-menu-modal"]').should('be.exist').and('be.visible');
//check  btn money
cy.get('div[data-testid="header-mobile-menu-modal"]').find('button[data-testid="header-mobile-menu-currency-picker-menu-item"]')
.should('have.text', 'TRY');
//cy.dismissPopupIfExists();

})
/*
it(' try select',function(){


cy.get('[data-testid="web-shell-header-mfe"]').find('button[data-testid="header-currency-picker-trigger"]')
.then($elemnts => {
  // Check if the element is visible
  if ($elemnts.is(':visible')) {
    cy.log('Element is visible');
  } else {
    cy.log('Element is not visible');
  }
});
//click on try
cy.get('[data-testid="web-shell-header-mfe"]').find('button[data-testid="header-currency-picker-trigger"]').click({force: true});
cy.wait('1000')
cy.get('div[data-testid="selection-modal"]').should('be.exist').and('be.visible');
cy.get('div[data-testid="selection-modal"]').then(function($div){
cy.get('div[data-testid="All currencies"]').find('button[data-testid="selection-item"]').contains("TRY").click({force: true});
cy.get('button[data-testid="header-currency-picker-trigger"]').should('have.text', 'TRY');

   //find popup and clise it

  // find pop
   cy.get('body').then($body => {
    const $modal = $body.find('button[aria-label="Dismiss sign-in info."]:visible');
    if ($modal.length > 0) {
      cy.log('مدال پیدا شد، در حال بستن...');
      // فقط در صورتی که وجود دارد کلیک می‌کند
      cy.wrap($modal).click({ force: true });
    } else {
      cy.log('مدالی نمایش داده نشد');
    }
  });


})


})
*/


/*

btn
data-testid="header-currency-picker-trigger"
data-testid="header-currency-picker-trigger"
دکمه نوع پول


div
data-testid="selection-modal"
div data-testid="All currencies"
div class="Picker_selection-list"
button data-testid="selection-item"
contains("Turkish Lira")*/


it('check try selected',function(){


})




/*
it('check try selecteed',function(){

//check try selectes

cy.get('button[data-testid="header-mobile-menu-button"]').click({force: true});
cy.get('div[data-testid="hero-banner-solid-bg-desktop"]').should('be.exist')
.and('be.visible');
cy.get('button[data-testid="header-mobile-menu-currency-picker-menu-item"]')
.should('have.text', 'TRY');


})
   
*/

})