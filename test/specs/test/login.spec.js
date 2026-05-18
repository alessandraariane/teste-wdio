// Arquivo: test/specs/login.spec.js

import LoginScreen from '../screens/login.screen.js';

describe('Fluxo de Autenticação do App', () => {
    
    it('Deve realizar o login com sucesso e exibir mensagem', async () => {
        // 1. Ação: Mandamos o robô executar a função que criamos no Screen Object
        await LoginScreen.realizarLogin('teste@ebac.com.br', '12345678');

        // 2. Asserção (Validação): Perguntamos ao robô se a mensagem de sucesso apareceu
        const alerta = await LoginScreen.mensagemSucesso;
        
        // Verificamos se o texto do alerta contém a mensagem esperada do app
        await expect(alerta).toHaveTextContaining('You are logged in!');
    });

});