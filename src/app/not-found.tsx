import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="section-space">
      <Container narrow className="text-center">
        <p className="text-sm font-semibold text-olive">۴۰۴</p>
        <h1 className="mt-2 text-3xl font-bold">صفحه پیدا نشد</h1>
        <p className="mt-3 text-muted">آدرس وارد شده وجود ندارد یا جابه‌جا شده است.</p>
        <Button href="/" variant="primary" className="mt-6">
          بازگشت به خانه
        </Button>
      </Container>
    </section>
  );
}
