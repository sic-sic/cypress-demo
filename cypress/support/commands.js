// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add('login', () => {
    cy.env(['USERNAME', 'PASSWORD']).then(({ username, password }) => {
        cy.session(
            [username, password], // Unique ID for this session
            () => {
                cy.visit('https://mdhmali.net');
                cy.get('.card > .card-body > form > :nth-child(1) > .input-group > .form-control', { log: false })
                    .invoke('removeAttr', 'disabled')
                    .invoke('val', username)
                    .trigger('input', { log: false });
                cy.get('input[name=mdp]', { log: false })
                    .invoke('removeAttr', 'disabled')
                    .invoke('val', password)
                    .trigger('input', { log: false });
                cy.get('.card > .card-body > form > .col-12 > .form-group > #login', { log: false })
                    .invoke('removeAttr', 'disabled')
                    .click();

                cy.get('.navbar-nav', { log: false }).should('be.visible');
            },
            {
                cacheAcrossSpecs: true, // Persists session across different specs and reruns
                validate() {
                    // Optional: verify the session is still valid before restoring
                    // cy.request('/api/user').its('status').should('eq', 200)
                },
            }
        )
    })
})