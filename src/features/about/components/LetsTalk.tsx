import { contactAnalytics } from '@/utils/contactAnalytics';
import { Button, Heading, Text } from '@/components/ui';
import { links } from '@/data/siteMetadata';

function LetsTalk() {
  return (
    <div
      className="
        text-center
        mt-10 rounded-2xl border border-border-light/70 bg-primary-50/90 p-6
        dark:border-border-dark/60 dark:bg-background-secondary-dark/30
        dark:shadow-none md:mt-12 md:p-8
      "
    >
      <Heading as="h2" className="flex items-center justify-center mb-3">
        Let’s talk
      </Heading>

      <Text className="mx-auto mb-5 max-w-2xl md:mb-6">
        I’d love to hear what you’re building, how your team works with coding agents, or what you thought of something you read here.
      </Text>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap items-center justify-center sm:pt-4">
        <Button
          className="w-full sm:w-auto"
          to={`mailto:${links.email}`}
          type="primary"
          size="medium"
          {...contactAnalytics({ name: 'contact_clicked', channel: 'email', placement: 'about_contact' })}
        >
          Email me
        </Button>

        <Button
          className="w-full sm:w-auto"
          to={links.linkedin}
          type="ghost"
          size="medium"
          {...contactAnalytics({ name: 'contact_clicked', channel: 'linkedin', placement: 'about_contact' })}
        >
          Connect on LinkedIn
        </Button>

        <Button
          className="w-full sm:w-auto"
          to={links.github}
          type="ghost"
          size="medium"
          {...contactAnalytics({ name: 'outbound_link_clicked', destination_host: 'github.com', placement: 'about_contact' })}
        >
          View GitHub
        </Button>
      </div>
    </div>
  );
}

export default LetsTalk;
