import { Container } from '@/components/ui/Container';
import { KineticButton } from '@/components/ui/KineticButton';

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center py-24">
      <h1 className="display-heading text-4xl text-ink sm:text-6xl">Page not found (404).</h1>
      <p className="mt-4 max-w-md text-ink-muted">The link may be outdated, or the page may have moved.</p>
      <div className="mt-8">
        <KineticButton href="/" label="Back to home" variant="primary" size="md" icon="right" />
      </div>
    </Container>
  );
}
