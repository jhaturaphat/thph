const {logDB} = require('../../configs/databases');

module.exports = {
    async testDB(){
        return await new Promise((resolve, reject) => {
            const command = "SELECT NOW()";
            logDB.query(command,[],(error, result)=>{
                if(error){
                return reject(error);
                }
                return resolve(results);
            })
            return reject("null");
        })
    },
};