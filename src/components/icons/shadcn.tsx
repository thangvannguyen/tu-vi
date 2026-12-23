/* Tên icon mà các thành phần shadcn/ui cần, trỏ về bộ icon tự dựng */
import { cn } from '@/lib/utils'
import { Icon, type IconName } from './index'

const alias = (name: IconName, extra = '') => ({ className }: { className?: string }) => <Icon name={name} className={cn('size-4', extra, className)} />

export const XIcon = alias('close')
export const CheckIcon = alias('check')
export const ChevronDownIcon = alias('down')
export const ChevronUpIcon = alias('down', 'rotate-180')
export const SearchIcon = alias('search')
export const CircleCheckIcon = alias('checkc')
export const InfoIcon = alias('info')
export const TriangleAlertIcon = alias('alert')
export const OctagonXIcon = alias('ban')
export const Loader2Icon = alias('refresh', 'animate-spin')
