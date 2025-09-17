import { AlgorandClient } from '@algorandfoundation/algokit-utils'
import { CrashGameFactory } from '../artifacts/algorun_contract/CrashGameClient'

// Below is a showcase of various deployment options you can use in TypeScript Client
export async function deploy() {
  console.log('=== Deploying CrashGame ===')

  const algorand = AlgorandClient.fromEnvironment()
  const deployer = await algorand.account.fromEnvironment('DEPLOYER')

  const factory = algorand.client.getTypedAppFactory(CrashGameFactory, {
    defaultSender: deployer.addr,
  })

  const { appClient, result } = await factory.deploy({ onUpdate: 'append', onSchemaBreak: 'append' })

  // If app was just created fund the app account
  if (['create', 'replace'].includes(result.operationPerformed)) {
    await algorand.send.payment({
      amount: (0.1).algo(),
      sender: deployer.addr,
      receiver: appClient.appAddress,
    })
  }

  const method = 'setGameData'
  const response = await appClient.send[method]({
    args: {gameid: 'game123',crashAt: '45.36', date: '2023-10-10' },
  })
  console.log(
    `Called ${method} on ${appClient.appClient.appName} (${appClient.appClient.appId}) with args = { gameid: 'game123',crashAt: '45.36', date: '2023-10-10' }, received: ${response.transaction}, transactions: ${response.transactions}, returns: ${response.returns?.keys}, txIds: ${response.txIds}, grouopId: ${response.groupId}, confirmation: ${response.confirmation}, confirmations: ${response.confirmations}`,
  )
}
