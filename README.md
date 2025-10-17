# UI-Components-Test-Cypress-Automation-1
A hands-on Cypress UI testing project focused on form components like input fields and radio buttons using real interactions and assertions on a modern web application.

What this project covers

✅ Typing into email fields, clearing and replacing values
✅ Using .invoke() and .should() to validate input behavior
✅ Navigating UI using click-based commands
✅ Testing radio button groups with assertions like .should('be.checked') and .should('not.be.checked')
✅ Handling disabled states and force interactions (e.g. { force: true })
✅ Use of scoped selectors like cy.contains() and .find() for precise targeting


Tech Stack
Cypress v15.4.0
Test runner config: cypress.config.js with base URL + viewport setup
Tests written in Mocha + Chai syntax


Skills Practiced
DOM traversal and scoped element selection
Assertion chaining using .should()
Effective Cypress command strategies: .type(), .clear(), .check()
Test organization with beforeEach for clean setup
Realistic UI test behavior simulation with delays
