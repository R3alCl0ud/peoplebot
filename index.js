import { Client, Events, GatewayIntentBits } from 'discord.js';
import { open } from "node:fs/promises"

const client = new Client({ intents: [GatewayIntentBits.GuildMembers] })

let roleID = "1428917321916878918";

client.on(Events.ClientReady, readyClient => {
    console.log("Ready to manage the people");
    readyClient.guilds.fetch()

});

client.on(Events.GuildMemberAdd, member => {
    member.roles.add(roleID).then(() => {
        console.log(`Added Citizen role to member with id: ${member.id}`)
    }).catch(e => {
        console.error(`Failed to add role to member with id: ${member.id}`);
        console.error(e);
    });
});

(async () => {
    readSecretToken().then(token => {
        if (token === undefined || token.length === 0) {
            console.error("No Login Token given!");
            process.exit();
        }
        console.log(`The login token: ${token}`);

        client.login(token)
    });
})();

async function readSecretToken() {
    let tokenFile = await open('/run/secrets/DISCORD_TOKEN');
    for await (const line of tokenFile.readLines()) {
        console.log(line);
        return line;
    }
}
