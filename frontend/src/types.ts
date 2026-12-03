// backend の dto/ListResponse.java・dto/CardResponse.java と同じ形。

export type Card = {
  id: number
  title: string
  description: string
  position: number
  /** 予定日時。例 "2026-09-20T10:00:00"(タイムゾーンなし)。未設定なら null。 */
  dueAt: string | null
  createdAt: string
}

export type TaskList = {
  id: number
  title: string
  position: number
  cards: Card[]
}
