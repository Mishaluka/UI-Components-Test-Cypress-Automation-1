/// <reference types="cypress" />


beforeEach('Open application', () => {
    cy.visit('/') // for now no specific page as we go to diffrent ones 
})

//Input Field

it.only('input field', () => {
    cy.contains('Forms').click()
    cy.contains('Form Layouts').click()

    cy.get('#inputEmail1').type('hello@test.com', { delay: 200 }).clear().type('Input your Email').clear()
        //delay will print each with 2 sec 
        // .clear method will remove text 
        // . type Method insert a new text 

    // cy.contains('nb-card', 'Using the Grid').contains('Email').type('Yes it Works').clear()
    const name = 'Mikhail'
    cy.contains('nb-card', 'Using the Grid').contains('Email').type(`${name}@gmail.com`)
        // to Clear validation we did early 
    cy.get('#inputEmail1').should('have.value', `${name}@gmail.com`).clear().type('Mikhailhanemann@gmail.com')
        // If I dont know the value I'm expect we can use NEGATIVE .not.have.value assortion 
        //cy.get('#inputEmail1').should('.not.have.value', '').clear().type('Mikhailhanemann@gmail.com')

    //.invoke('prop', 'value') can use this method to extract value from the input to use it later
    cy.contains('Auth').click()
    cy.contains('Login').click()

    cy.get('#input-email').type('test@gmail.com')
    cy.get('#input-password').type('12345{Enter}')
})


//Radio buttons

it.only('radio buttons', () => {

    cy.contains('Forms').click()
    cy.contains('Form Layout').click()

    cy.contains('nb-card', 'Using the Grid').find('[type="radio"]').then(allRadioButtons => {
        cy.wrap(allRadioButtons).eq(0).check({ force: true }).should('be.checked')
            //select by index method .eq started from (0) so the event is hidden 
            //So we need use command {force:true}
        cy.wrap(allRadioButtons).eq(1).check({ force: true })
            //first button shuld not be checked
        cy.wrap(allRadioButtons).eq(0).should('not.be.checked')

        cy.wrap(allRadioButtons).eq(2).should('be.disabled')
    })

    // Check lables on selected radio buttons Option 1
    // cy.contains('nb-card', 'Using the Grid').contains('Option 1').click({ force: true })
    // Option 2 better to use find parant and child 
    cy.contains('nb-card', 'Using the Grid').contains('label', 'Option 1').find('input').check({ force: true })

})