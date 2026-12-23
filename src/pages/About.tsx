import { Container, PageHeader } from '@/components/common'
import { Blocks } from '@/components/content/Blocks'
import { ABOUT } from '@/data/about'
import { useTitle } from '@/lib/use-title'

export default function About() {
  useTitle('Tử Vi là gì?')
  return (
    <>
      <PageHeader title="Tử Vi là gì?" desc="Một trang giới thiệu ngắn cho người lần đầu tìm hiểu." />
      <Container className="pt-6 pb-20">
        <div className="prose-lesson mx-auto max-w-[46rem]"><Blocks blocks={ABOUT} /></div>
      </Container>
    </>
  )
}
