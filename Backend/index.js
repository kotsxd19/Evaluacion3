import app from './app.js'
import './database.js'
import {config} from './src/config.js'

async function main(){
    app.listen(config.server.port)
    
                    console.log("log"+config.email.user_email)
            console.log("log"+config.email.user_password)
    console.log("server on port " + config.server.port)
}

main();
