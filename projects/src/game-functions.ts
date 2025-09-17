import { SingleStake } from "./types";
import { AlgorandClient } from "@algorandfoundation/algokit-utils";
import { CrashGameFactory } from "../algorun-contract/smart_contracts/artifacts/algorun_contract/CrashGameClient";
import { randomUUID, UUID } from "crypto";
import dotenv from "dotenv";
dotenv.config();

/**
 * Withdraw function - calculates payout based on stake and current multiplier
 */
export function withdraw(address: string, stake: SingleStake, multiplier: number): number {
  const amount = stake.amount * multiplier;
  console.log(`Withdraw - Address: ${address}, Stake: ${stake.amount}, Multiplier: ${multiplier}, Payout: ${amount}`);
  return amount;
}

function generateRandomString(): string {
  return randomUUID();
}



/**
 * Save game result to database
 */
export async function saveToDB(crashAt: number): Promise<void> {
  const gameid = generateRandomString();
  const formattedCrashAt = parseFloat(crashAt.toFixed(2));
  console.log(`Saving game to DB - Crashed at: ${formattedCrashAt}`);
  const algorand = AlgorandClient.testNet();
  const gameCreator = await algorand.account.fromMnemonic(`${process.env.GAME_CREATOR_MNEMONIC}`)
    const factory = algorand.client.getTypedAppFactory(CrashGameFactory, {
    defaultSender: gameCreator.addr,
  })
  const {appClient} = await factory.send.create.bare();
  // TODO: Implement actual database save logic
  const response = await appClient.send.setGameData({ args: { gameid: `${gameid}`, crashAt: `${formattedCrashAt}`, date: `${Date.now()}` } });
  console.log(response.return);

  // This could be a database insert, API call, etc.

  // Simulate async operation
  await new Promise((resolve) => setTimeout(resolve, 100));
}

/**
 * Calculate current multiplier based on start time, end time, current time, and crash value
 */
export function calculateMultiplier(startTime: number, endTime: number, currentTime: number, crashAt: number): number {
  if (currentTime < startTime) return 1.0;
  if (currentTime >= endTime) return crashAt; // Return actual crash value when crashed

  const elapsed = currentTime - startTime;
  const totalDuration = endTime - startTime;
  const progress = elapsed / totalDuration;

  // Linear progression from 1.00 to crashAt
  return 1.0 + progress * (crashAt - 1.0);
}
