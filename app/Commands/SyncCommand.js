export default {

    name: 'sync',
    description: 'Executa a sincronizacao do cronjob',
    arguments: {

    },

    handle: async function () {
        console.log('sync executado');
    }
}
