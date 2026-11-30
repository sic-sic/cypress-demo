Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from
    // failing the test
    return false
})

describe('uploader', () => {
    let pelerins;

    before(() => {
        cy.login();
        cy.visit('https://mdhmali.net/Scan/loading');
    })

    after(() => {
        if (pelerins !== undefined) { 
        const formatted = `[\n${pelerins.map(item => JSON.stringify(item)).join(',\n')}\n]`;
        cy.writeFile('cypress/fixtures/pelerins.json', formatted, 'utf-8');
        }
    })

    it('upload', () => {
        cy.intercept('POST', 'https://mdhmali.net/Pelerin/save_scan2').as('save');
        cy.fixture('pelerins.json').then((fixture) => {
            pelerins = [...fixture];
            fixture.forEach((pelerin) => {
                reloadUntilPhotoVisible(10);
                cy.get('input#photo', { log: false }).selectFile('../PASSPORTS/' + pelerin.documentNumber + '.jpg');
                cy.get('#detected > canvas', { log: false }).should('be.visible');
                cy.get('button#parse', { log: false }).click();
                cy.get('body').then(($body) => {
                    if ($body.find('#pcards').is(':visible')) {
                        cy.get('#nom', { log: false }).should('be.visible');
                        cy.get('#nom', { log: false })
                            .invoke('val', Cypress.env('PHONE_NUMBER'))
                            .trigger('input', { log: false });
                        cy.get('.col-mb-12 > .input-group > .form-control', { log: false }).click();
                        cy.wait('@save', { log: false }).then((res) => {
                            if (res.response && [303].includes(res.response.statusCode)) {
                                cy.get('body').then(($body2) => {
                                    const $error = $body2.find('.alert.alert-danger');
                                    const isError = $error.length > 0 && $error.is(':visible');
                                    if (!isError) {
                                        pelerins.splice(pelerins.findIndex(p => p.documentNumber === pelerin.documentNumber), 1);
                                    }
                                })
                            }
                        })
                    }
                })
            })
        })
    })

    function reloadUntilPhotoVisible(retriesLeft = 5) {
        console.log('reloading until photo', retriesLeft);
        // Wait briefly for initial render/hydration, then inspect the DOM synchronously
        cy.get('body', { log: false }).then(($body) => {
            const $photo = $body.find('input#photo')
            const isVisible = $photo.length > 0 && $photo.is(':visible')

            if (isVisible) {
                return
            }

            if (retriesLeft <= 0) {
                throw new Error('input#photo never became visible after multiple reloads')
            }

            // Reload and try again
            cy.log(`input#photo not visible, reloading... (${retriesLeft} retries left)`)
            cy.reload({ log: false })
            cy.wait(1000, { log: false }) // Optional: give the flaky server a moment to settle
            reloadUntilPhotoVisible(retriesLeft - 1)
        })
    }
})