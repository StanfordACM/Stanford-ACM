import Layout from '../components/layout';
import {
  LinkComponent,
  Paragraph,
  Section,
  Title
} from '../components/section';

export default function SocialGames() {
  return (
    <Layout title="Social Games" pageName="socialGames">
      <Section id="socialGames">
        <Title>Social Games</Title>
        <Paragraph>
          We play social deduction games, primarily Blood on the Clocktower.
          Think Mafia/Werewolf but everyone having a special character role and
          puzzling out the interactions through group conversation. You can
          learn more about BOTC{' '}
          <LinkComponent href="https://bloodontheclocktower.com/">
            here
          </LinkComponent>
          . We also enjoy many other puzzles and card games!
        </Paragraph>
      </Section>
      <Section id="meetings">
        <Title as="h2">Meeting Information</Title>
        <Paragraph>
          We typically meet on Saturday nights in the Yost (a GovRow dorm)
          lounge. Join our Slack channel in the ACM workspace for more detailed
          announcements!
        </Paragraph>
      </Section>
      <Section id="beginners">
        <Title as="h2">
          What if I have never socially deduced anything before?
        </Title>
        <Paragraph>
          You should still attend! We welcome all levels of experience and are
          always happy to introduce new players to games.
        </Paragraph>
      </Section>
      <Section id="contact">
        <Title as="h2">Further Questions?</Title>
        <Paragraph>
          Contact{' '}
          <LinkComponent href="mailto:elanac25@stanford.edu">
            elanac25@stanford.edu
          </LinkComponent>{' '}
          and{' '}
          <LinkComponent href="mailto:leejj@stanford.edu">
            leejj@stanford.edu
          </LinkComponent>
          .
        </Paragraph>
      </Section>
    </Layout>
  );
}
