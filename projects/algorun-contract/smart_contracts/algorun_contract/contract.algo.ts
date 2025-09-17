import { Contract, GlobalState, uint64, abimethod } from '@algorandfoundation/algorand-typescript';

export class CrashGame extends Contract {
  gameid = GlobalState<string>();
  crashAt = GlobalState<string>();
  date = GlobalState<string>();

  @abimethod()
  setGameData(gameid: string, crashAt: string, date: string): void {
    this.gameid.value = gameid;
    this.crashAt.value = crashAt;
    this.date.value = date;
  }
}