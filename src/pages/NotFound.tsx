import { Link } from 'react-router'
import { Container } from '@/components/common'
import { Button } from '@/components/ui/button'
import { useTitle } from '@/lib/use-title'

export default function NotFound() {
  useTitle('Không tìm thấy trang')
  return (
    <Container className="py-24">
      <h1 className="text-4xl font-bold text-primary sm:text-5xl">Không tìm thấy trang</h1>
      <p className="mt-4 text-muted-foreground">Đường dẫn có thể đã thay đổi.</p>
      <Button className="mt-6" asChild><Link to="/">Về trang chủ</Link></Button>
    </Container>
  )
}
