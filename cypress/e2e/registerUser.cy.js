import webTablesPage from "../pages/webTablesPage"

describe('Web Tables Automation - DemoQA', () => {

  beforeEach(() => {
    webTablesPage.visit()
  })


  // =========================
  // POSITIVE TEST
  // =========================

  it('Register multiple users from CSV', () => {

    cy.task('readCSV', 'cypress/fixtures/users.csv')
      .then((users) => {

        users.forEach((user) => {

          webTablesPage.clickAdd()

          webTablesPage.fillForm(user)

          webTablesPage.submit()

          // validasi data masuk table
          cy.contains(user.firstName).should('exist')

        })

      })

  })


  // =========================
  // NEGATIVE TEST CASES
  // =========================

  describe('Negative Test Cases', () => {


    it('Should not allow empty Email', () => {

      webTablesPage.clickAdd()

      cy.get('#firstName').type('Test')
      cy.get('#lastName').type('User')

      // email dikosongkan

      cy.get('#age').type('25')
      cy.get('#salary').type('5000')
      cy.get('#department').type('QA')

      cy.get('#submit').click()

      // modal tetap terbuka (validation triggered)
      cy.get('.modal-content').should('be.visible')

      // data tidak masuk table
      cy.contains('Test').should('not.exist')

    })


    it('Should not allow Age with characters', () => {

      webTablesPage.clickAdd()

      cy.get('#firstName').type('Test')
      cy.get('#lastName').type('User')
      cy.get('#userEmail').type('test@mail.com')

      // input age huruf
      cy.get('#age').type('abc')

      cy.get('#salary').type('5000')
      cy.get('#department').type('QA')

      cy.get('#submit').click()

      // form tetap terbuka
      cy.get('.modal-content').should('be.visible')

      // data tidak masuk table
      cy.contains('Test').should('not.exist')

    })


    it('Should not allow empty Salary', () => {

      webTablesPage.clickAdd()

      cy.get('#firstName').type('Test')
      cy.get('#lastName').type('User')
      cy.get('#userEmail').type('test@mail.com')

      cy.get('#age').type('25')

      // salary kosong

      cy.get('#department').type('QA')

      cy.get('#submit').click()

      // modal tetap terbuka
      cy.get('.modal-content').should('be.visible')

      // data tidak masuk table
      cy.contains('Test').should('not.exist')

    })


  })

})