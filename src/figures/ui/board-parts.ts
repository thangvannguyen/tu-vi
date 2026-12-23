import type { ReactNode } from 'react'

export interface BoardCell { className?: string; corner?: ReactNode; body?: ReactNode }
export interface BoardLine { from: number; to: number; kind: 'tamhop' | 'xung' }

/** Ba cạnh của tam giác tam hợp */
export const triangle = ([a, b, c]: number[]): BoardLine[] => [[a, b], [b, c], [a, c]].map(([from, to]) => ({ from, to, kind: 'tamhop' }))

/* Màu nền ô theo vai trò trong tam phương tứ chính */
export const CELL_TONE = { chinh: 'bg-sun text-sun-foreground [&_*]:text-inherit!', xung: 'bg-primary/14', tamhop: 'bg-sun-soft', nhihop: 'bg-muted' }
