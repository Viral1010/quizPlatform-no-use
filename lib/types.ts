export interface Theme {
  /**
   * Data URL (or remote URL) of a photo shown as the backdrop behind the
   * question. `null` means no background image.
   */
  backgroundImage: string | null
  /** When true, question and option text is rendered noticeably larger. */
  largeText: boolean
}

export const defaultTheme: Theme = {
  backgroundImage: null,
  largeText: false,
}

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
