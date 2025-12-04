describe('flytodat test',function(){

beforeEach('visit',function(){
    cy.visit('https://www.flytoday.ir');
    cy.wait(3000);
    // check header exist
cy.get('header.bg-white').should('be.exist');
// check first tab is active
cy.get('li.tabs_selected__rg6iJ')
  .should('exist')
  .and('contain.text', 'پرواز داخلی')

})

it('search',function(){
    cy.get('button.field_baseField__Oy6Wv')
    .contains('مبدا').should('be.exist')
    .click({force:true});
//انتخاب مبدا
  cy.get('.autocomplete_optionsWrapper__FJAB3', { timeout: 4000 })  // تا 4 ثانیه منتظر بمونه
  .contains('تهران')
  .should('be.visible')
  .click({ force: true });
//انتخاب مقصد
  cy.get('button')
  .contains('مقصد').should('be.exist')
  .click({force:true});
  cy.get('.autocomplete_optionsWrapper__FJAB3', { timeout: 4000 })  // تا 4 ثانیه منتظر بمونه
  .contains('مشهد')
  .should('be.visible')
  .click({ force: true });
//انتخاب تاریخ رفت


cy.get('.date-field_dateField__lelNI', { timeout: 4000 })
  .find('button')
  .contains('رفت')
  .debug()
  .click({ force: true });
cy.wait(2000);
// check calendar exist and visible
cy.get('.calendar-body_calendarWrapper__fRUc6')

.should('be.exist')
  .and('be.visible')
 //choose last day of the month
  cy.get('.month_daysWrapper__K4F0U button').last()
    .should('be.exist');
    cy.get('.month_daysWrapper__K4F0U').find('span.day_dayNumber__JF5Iy').last().click({ force: true });

   // span.day_dayNumber__JF5Iy
   cy.get('button.new_newButton__gm0Gv.new_primary__BgrQ5.new_contained__osHEL.new_small__yJ_Fh')
   .contains('تایید')

   .click({ force: true });
   cy.wait(2000);
 //cy.get('button').contains('31').should('be.exist');


//cy.get('div[#search-bar]').find('button').contains('مسافرها').debug(true);
//date-field_dateField__lelNI
//cy.get('#search-bar').find('.field_baseField__Oy6Wv field_fullWidth__5bSG_')
//.find('button').contains('مسافرها').click({force:true});
cy.get('#search-bar',{ timeout: 4000 }).find('button')
  .contains('مسافرها').debug(true)
  .click({force:true});


cy.get('div.quantity-picker_quantityPicker__z9Mas').find('span.icon-plus').first()
.should('be.exist').click({force:true});


cy.get('div.flight-search-bar_passengerQuantityWrapper__9jBj1',{timeout:2000}).find('button')
.contains('تایید').click({force:true});
cy.wait(2000);
//click serch button
cy.get('#search-bar',{ timeout: 4000 }).find('button')
  .contains('جستجو').debug(true)
  .click({force:true});
//show results
cy.wait(4000);
 cy.get('#general-itineraries-container').as('flylist');
 cy.get('@flylist').should('be.visible')
  .and('be.exist');
  cy.wait(2000);
//first flight
/*
  cy.get('#general-itineraries-container',{timeo:2000}).find('#itinerary0').as('firstFlight');
  cy.get('@firstFlight').should('be.exist')
  .and('be.visible')

  cy.get('#general-itineraries-container',{timeo:2000}).find('#itinerary0').within(() => {

    cy.get('button').contains('جزئیات و خرید').as('buyButton');
    cy.get('@buyButton')
    .should('be.exist')
    .and('be.visible')
    .click({force:true});
  })
  

cy.wait(1000);  
  cy.get('#general-itineraries-container', { timeout: 2000 })
  .find('#itinerary0')
  .within(() => {
    cy.contains('button', 'جزئیات و خرید', { timeout: 3000 }) 
       .should('be.visible')
      .click({ force: true });
  });


  

*/
    
    


})



})  