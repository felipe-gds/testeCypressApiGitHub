Cypress.Commands.add('githubRequest', (method, endpoint, body) => {
  return cy.env(['github_token']).then(({ github_token }) => {
    const requestConfig = {
      method,
      url: endpoint,
      headers: {
        Authorization: `Bearer ${github_token}`,
        Accept: 'application/vnd.github+json',
      },
      failOnStatusCode: false,
    };
    if (body !== undefined) {
      requestConfig.body = body;
    }
    return cy.request(requestConfig);
  })
})