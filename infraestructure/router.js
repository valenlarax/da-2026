import { configureUserRouter } from './user_router.js';

export function configureRouter(router) {
    console.log('configurando rutas principales');
    configureUserRouter(router);
}