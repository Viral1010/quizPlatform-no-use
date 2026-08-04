export interface Question {
  id: string
  /** The prompt shown to players (and to the host while recording). */
  text: string
  /** Answer choices, revealed together when the round begins. */
  options: string[]
  /** Index into `options` of the correct choice. */
  correctIndex: number
  /** How long players get to answer once options are revealed, in seconds. */
  durationSeconds: number
}
