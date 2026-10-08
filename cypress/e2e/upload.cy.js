Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from
    // failing the test
    return false
})

describe('uploader', () => {
    const errors = [];

    before(() => {
        cy.visit('https://mdhmali.net');
        cy.get('.card > .card-body > form > :nth-child(1) > .input-group > .form-control').type('CHERIFLA2025');
        cy.get('input[name=mdp]').type('CH3174CH');
        cy.get('.card > .card-body > form > .col-12 > .form-group > #login').click();
        cy.get('.navbar-nav').should('be.visible');
    })

    after(() => {
        cy.writeFile('Erreurs.txt', errors.join('\n'), 'utf-8');
    })


    function detectError($form, pelerin) {
        // Extract values instantly using jQuery wrapper
        const lastName = $form.find('#lastName').val();
        const firstName = $form.find('#otherNames').val();
        const documentNumber = $form.find('#documentNumber').val();
        const delivryDate = $form.find('#delivryDate').val();
        const birthDate = $form.find('#birthDate').val();
        const expiryDate = $form.find('#expiryDate').val();
        const sex = $form.find('#sex').val();
        const nationality = $form.find('#nationality').val();

        let error = '';
        if (firstName !== pelerin.firstName) error += `Prénom ( ${firstName} ≠ ${pelerin.firstName} ) | `;
        if (lastName !== pelerin.lastName) error += `Nom ( ${lastName} ≠ ${pelerin.lastName} ) | `;
        if (documentNumber !== pelerin.documentNumber) error += `Passport ( ${documentNumber} ≠ ${pelerin.documentNumber} ) | `;
        if (birthDate !== pelerin.birthDate) error += `Date naissance ( ${birthDate} ≠ ${pelerin.birthDate} ) | `;
        if (delivryDate !== pelerin.delivryDate) error += `Date de delivrance ( ${delivryDate} ≠ ${pelerin.delivryDate} ) | `;
        if (expiryDate !== pelerin.expiryDate) error += `Date d'expiration ( ${expiryDate} ≠ ${pelerin.expiryDate} ) | `;
        if (sex !== pelerin.sex) error += `Sexe ( ${sex} ≠ ${pelerin.sex} ) | `;
        if (nationality !== pelerin.nationality) error += `Sexe ( ${nationality} ≠ ${pelerin.nationality} ) | `;

        if (error.length > 0) {
            return `Erreur sur ${pelerin.firstName} ${pelerin.lastName} avec passport: ${pelerin.documentNumber}. Détails: ${error}`
        }

        return undefined;
    }

    it('upload', () => {
        cy.visit('https://mdhmali.net/Scan/loading');
        cy.fixture('pelerins.json').then((fixture) => {
            fixture.forEach(pelerin => {
                cy.get('input#photo').should('be.visible');
                cy.get('input#photo').selectFile('cypress/downloads/' + pelerin.documentNumber + '.jpg');
                cy.get('#detected > canvas').should('be.visible');
                cy.get('button#parse').click();
                cy.get('#nom').should('be.visible');
                cy.get('#nom').type('76463174');
                cy.get('form').then(($form) => {
                    const error = detectError($form, pelerin);
                    if (error) errors.push(error);
                });
                cy.get(':nth-child(13) > .col-mb-4 > .input-group > input.form-control').type('badsidibe73@gmail.com');
                cy.get('.col-mb-12 > .input-group > .form-control').click();
            });
        })
    });
})