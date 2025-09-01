import { IInputAdapter } from "./IInputAdapter.js";

export class SimulatedInputAdapter extends IInputAdapter {
  onLeft(cb) { loop(2, cb); }      // simula moverse a la izquierda
  onRight(cb) { loop(3, cb); }     // simula moverse a la derecha
  onJump(cb) { loop(5, cb); }      // simula un salto cada 5s
}
