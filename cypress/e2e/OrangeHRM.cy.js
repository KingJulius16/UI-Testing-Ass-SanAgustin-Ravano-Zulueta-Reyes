describe('OrangeHRM Cypress Testing', () => {
  const url = 'https://opensource-demo.orangehrmlive.com/';

  beforeEach(() => {
    cy.visit(url);
  });

  it('Valid Login', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/dashboard');
    cy.get('.oxd-topbar-header-breadcrumb').should('contain', 'Dashboard');
  });

  it('Invalid Login', () => {
    cy.get('input[name="username"]').type('Mali');
    cy.get('input[name="password"]').type('Mali din');
    cy.get('button[type="submit"]').click();
    
    cy.get('.oxd-alert-content-text').should('be.visible').and('contain', 'Invalid credentials');
  });

  it('User Action: Add Employee', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.contains('PIM').click();
    cy.get('button').contains('Add').click();
    
    cy.get('input[name="firstName"]').type('Test');
    cy.get('input[name="lastName"]').type('User');
    cy.get('button[type="submit"]').click();

    cy.get('.oxd-toast-content-text').should('contain', 'Successfully Saved');
  });


  it('Logout', () => {
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();

    cy.url().should('include', '/dashboard');

    cy.get('.oxd-userdropdown-tab').should('be.visible').click();

    cy.get('.oxd-dropdown-menu').should('be.visible');
    cy.contains('a.oxd-userdropdown-link', 'Logout').click();

    cy.url().should('include', '/auth/login');
  });


});