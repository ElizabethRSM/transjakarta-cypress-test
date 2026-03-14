class WebTablesPage {

  visit() {
    cy.visit('https://demoqa.com/webtables')
  }

  clickAdd() {
    cy.contains('Add').click()
  }

  fillForm(user) {
    cy.get('#firstName').type(user.firstName)
    cy.get('#lastName').type(user.lastName)
    cy.get('#userEmail').type(user.email)
    cy.get('#age').type(user.age)
    cy.get('#salary').type(user.salary)
    cy.get('#department').type(user.department)
  }

  submit() {
    cy.get('#submit').click()
  }

}

export default new WebTablesPage()