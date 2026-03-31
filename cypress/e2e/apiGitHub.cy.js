/// <reference types="cypress">

describe('Teste e2e API - GitHub', () => {

    const repoNome = `test-api-github${Date.now()}`
    const url = 'https://api.github.com'
    let githubUser
    let issueID

    beforeEach(() => {
        cy.env(['githubUser']).then(({ githubUser: githubUserEnv }) => {
            githubUser = githubUserEnv
        });
      });

    it('deve criar um repositório no GitHub e validar os dados de retorno', () => {

        cy.githubRequest('POST', `${url}/user/repos`, {
            name: repoNome,
            description: 'Repositório criado para teste de QA',
            private: false,
            has_issues: true,
        }).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('name', repoNome)
            expect(response.body.owner.login).to.eq(githubUser)
            expect(response.body.html_url).to.contain(repoNome)

            cy.log('ID do Repositório Criado:', response.body.id)
        })
    })

    it('deve consultar repositório criado', () => {
        cy.githubRequest('GET', `${url}/repos/${githubUser}/${repoNome}`).then((response) => {
            expect(response.status).to.eq(200)
        })
    })

    it('deve criar uma issue no repositório recém-criado', () => {
        cy.githubRequest('POST', `${url}/repos/${githubUser}/${repoNome}/issues`, {
            title: 'Issue de Teste Automatizado',
            body: 'Esta issue foi criada para validar o fluxo de QA.',
            labels: ['automated-test'],
        }).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.have.property('title', 'Issue de Teste Automatizado')

            issueID = response.body.number
            cy.log('Numero da issue criada: ', issueID)
        })
    })

    it('deve consultar issue criada', ()=> {
        cy.githubRequest('GET', `${url}/repos/${githubUser}/${repoNome}/issues/${issueID}`).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.number).to.eq(issueID)
        })
    })

    it('deve deletar o repositório criado', () => {
        cy.githubRequest('DELETE', `${url}/repos/${githubUser}/${repoNome}`).then((response) => {
            expect(response.status).to.eq(204)
            cy.log('Repositório deletado com sucesso para limpar o ambiente.')
        })
    })

    it('deve validar que não existe mais o repositório deletado', () => {
        cy.githubRequest('GET', `${url}/repos/${githubUser}/${repoNome}`).then((response) => {
            expect(response.status).to.eq(404)
        })
    })
})