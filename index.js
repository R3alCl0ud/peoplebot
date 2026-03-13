import { Client, Events, GatewayIntentBits } from 'discord.js';
import {open} from "node:fs/promises"

const client = new Client({intents: [GatewayIntentBits.GuildMembers]})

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

let token = process.env.token | await readSecretToken();

if (token === undefined || token.length === 0) {
    console.error("No Login Token given!");
    process.exit();
}


async function readSecretToken() {
    let tokenFile = await open('/run/secrets/DISCORD_TOKEN')
    return await tokenFile.readLines()
}

client.login(token)