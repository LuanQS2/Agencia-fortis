// Função que é chamada quando o formulário é enviado
document.getElementById('payment-form').addEventListener('submit', function(event) {
    // Previne o envio do formulário para tratar o pagamento antes
    event.preventDefault();
  
    // Obtendo os valores dos campos de entrada
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);
    const paymentMethod = document.getElementById('payment-method').value;
  
    // Verificando se os campos foram preenchidos corretamente
    if (!name || !email || !address || amount <= 0 || !paymentMethod) {
      alert("Por favor, preencha todos os campos corretamente!");
      return;
    }
  
    // Simulação do processo de pagamento
    let paymentMessage = `Pagamento de R$${amount.toFixed(2)} realizado com sucesso!\n\n`;
    paymentMessage += `Nome: ${name}\nEmail: ${email}\nEndereço: ${address}\nForma de Pagamento: ${paymentMethod === 'credit-card' ? 'Cartão de Crédito' : 'Boleto Bancário'}`;
  
    alert(paymentMessage);
  
    // Limpar os campos após o pagamento (opcional)
    document.getElementById('payment-form').reset();
  });
  