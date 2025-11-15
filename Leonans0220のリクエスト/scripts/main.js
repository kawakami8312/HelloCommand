import * as server from "@minecraft/server";
//ここにコードを記述
server.system.beforeEvents.startup.subscribe(ev => {
  ev.customCommandRegistry.registerCommand({
    name:"le:hello",
    description:"挨拶をするコマンド",
    permissionLevel:server.CommandPermissionLevel.Any,
    mandatoryParameters:[],
    optionalParameters:[]
  },(origin, arg) => {
    server.system.runTimeout(() => {
      origin.sourceEntity.runCommand("say こんにちわ！")
    })
  })
})
