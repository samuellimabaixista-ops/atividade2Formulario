import express from 'express';

const host = '0.0.0.0';
const porta = 3500;

const app = express();
var listaCliente=[];

app.use(express.urlencoded({extended:true}));

app.get('/', (req, res) => {
    res.send('<h1>Atividade 02 - Formulário!</h1>');
});


app.get('/cliente', (req, res) => {
    res.write(`
        <html lang="pt-br">
            <head>
                <meta charset = "UTF-8">
                <title>Formulário de Cadastro de Cliente</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
            </head>
            <body>
                
                <div class = "container mt-5"> 
                <form method="POST" action="/cliente" class="row g-3">        
                        <legend><h3>
                            Cadastro de Cliente</h3>
                        </legend>
                    <div class="col-md-6">
                        <label for="inputName" class="form-label">Nome Completo</label>
                        <input type="text" class="form-control" id="nome" name="nome">
                    </div>
                    <div class="col-md-6">
                        <label for="inputPassword4" class="form-label">Senha</label>
                        <input type="password" class="form-control" id="senha" name="senha">
                    </div>
                    <div class="col-12">
                        <label for="inputAddress" class="form-label">Endereço</label>
                        <input type="text" class="form-control" id="endereco" name="endereco">
                    </div>
                    <div class="col-md-6">
                        <label for="inputCity" class="form-label">Cidade</label>
                        <input type="text" class="form-control" id="cidade" name="cidade">
                    </div>
                    <div class="col-md-4">
                        <label for="inputState" class="form-label">Estado</label>
                        <select id="estado" class="form-select" name="estado">
                        <option selected>Escolha</option>
                        <option>AM</option>
                        <option>PR</option>
                        <option>RJ</option>
                        <option>SP</option>
                        </select>
                    </div>
                    <div class="col-md-2">
                        <label for="inputZip" class="form-label">Cep</label>
                        <input type="text" class="form-control" id="cep" placeholder="9999-999" name="cep">
                    </div>
                    <div class="col-12">
                        <button type="submit" class="btn btn-primary">Cadastrar Cliente</button>
                    </div>
                </form>
               </div> 
               
            </body>
             <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </html>    
        
        `);
    res.end();

});

app.post("/cliente", (requisicao, resposta) => {
    const nome= requisicao.body.nome;
    const cep= requisicao.body.cep;

    listaCliente.push(
        {
            "nome":nome,
            "cep":cep
        }
    );

    resposta.redirect("/listaCliente");

});

app.get("/listaCliente", (requisicao, resposta) => {
    resposta.write(`
         <html lang="pt-br">
            <head>
                <meta charset = "UTF-8">
                <title>Formulário de Cadastro de Cliente</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
            </head>
            <body>
                <div class = "container mt-5"> 
                    <table class="table table-success table-striped">
                        <thead>
                            <tr>
                            <th scope="col">id</th>    
                            <th scope="col">Nome</th>
                                <th scope="col">Cep</th>
                            </tr>
                        </thead>
                        <tbody>
    `);

        for(let i=0;i<listaCliente.length;i++){
            const cliente = listaCliente[i];
            resposta.write(`
                <tr>
                    <td>${i+1}</td>
                    <td>${cliente.nome}</td>
                     <td>${cliente.cep}</td>
                </tr>
                `)
        }
    resposta.write(`    </tbody>
                    </table>
                    <a href="/cliente" class="btn btn-primary">Continuar Cadastrando...</a>
                </div>     
         </body>
             <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </html>    
    `);
    resposta.end();
});

app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`);
});