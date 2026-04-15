
export function configureUserRouter(router) {
    console.log('Configurando rutas de usuario');
    
    router.get('/users', (req, res) =>{
        res.json({ message: 'list of users'});
    });
}