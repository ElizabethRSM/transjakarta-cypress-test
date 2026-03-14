describe('Resizable Test', () => {

  it('Resize the box', () => {

    cy.visit('https://demoqa.com/resizable')

    cy.get('#resizableBoxWithRestriction')
      .find('.react-resizable-handle')
      .trigger('mousedown', { which: 1 })
      .trigger('mousemove', { clientX: 400, clientY: 200 })
      .trigger('mouseup', { force: true })

  })

})