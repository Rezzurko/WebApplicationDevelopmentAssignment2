
describe('Portfolio Website E2E Tests', () => {
  it('successfully loads the portfolio homepage', () => {
    cy.visit('http://localhost:5173/')

    cy.contains('Welcome To My Portfolio').should('be.visible')
    cy.contains("Hi, I'm Michael Borromeo").should('be.visible')
  })

  it('displays the portfolio navigation', () => {
    cy.visit('http://localhost:5173/')

    cy.contains('Home').should('be.visible')
    cy.contains('About').should('be.visible')
    cy.contains('Projects').should('be.visible')
    cy.contains('Education').should('be.visible')
    cy.contains('Services').should('be.visible')
    cy.contains('Contact').should('be.visible')
  })
})
