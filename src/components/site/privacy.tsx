import { PageHero } from "@/components/site/site-layout";
import { SITE } from "@/content/nova-gen";

export function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Trust"
        title="Privacy Policy"
        body="Last Updated: 27 November 2026. At Nova Gen, building a community also means handling your personal information responsibly."
      />

      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
          <div className="space-y-10 text-sm leading-relaxed text-dim sm:text-base">
            <p className="text-foreground">
              This Privacy Policy explains what information we collect, why we collect it, how we
              use it, when we may share it, and the choices available to you when you interact with
              Nova Gen.
            </p>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                1. About Nova Gen
              </h2>
              <p>
                Nova Gen is a community for young people to learn, build, connect, and grow through
                shared experiences, learning activities, projects, events, and collaboration
                opportunities.
              </p>
              <p>
                For the purposes of this policy, Nova Gen Community refers to the community and the
                team responsible for managing its activities.
              </p>
              <div className="rounded-lg border border-line bg-surface p-5 text-sm">
                <p>
                  <span className="font-semibold text-foreground">Data Controller:</span> Tomiwa
                  Sanni
                </p>
                <p className="mt-1">
                  <span className="font-semibold text-foreground">Contact Email:</span>{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-[#098A36] underline-offset-4 hover:underline"
                  >
                    {SITE.email}
                  </a>
                </p>
                <p className="mt-1">
                  <span className="font-semibold text-foreground">Website:</span>{" "}
                  <a
                    href={SITE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-[#098A36] underline-offset-4 hover:underline"
                  >
                    {SITE.websiteUrl}
                  </a>
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                2. Information We Collect
              </h2>
              <p>
                When you apply to join or participate in Nova Gen activities, we may collect the
                following information:
              </p>
              <h3 className="pt-2 text-base font-semibold text-foreground">Personal Information</h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Full name</li>
                <li>Email address</li>
                <li>WhatsApp phone number</li>
                <li>Country and state</li>
                <li>Birthday (day and month only, where provided)</li>
              </ul>

              <h3 className="pt-2 text-base font-semibold text-foreground">
                Professional and Community Information
              </h3>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>X (Twitter) and LinkedIn profile links</li>
                <li>Skills and areas of expertise</li>
                <li>Industries and interests</li>
                <li>Experience level</li>
                <li>Portfolio, project, and work links</li>
                <li>Content creation interests</li>
                <li>Community participation and volunteering experience</li>
                <li>Your reasons for joining Nova Gen</li>
                <li>Your responses to membership and community forms</li>
              </ul>

              <h3 className="pt-2 text-base font-semibold text-foreground">
                Communication Information
              </h3>
              <p>
                We may retain messages, enquiries, feedback, and other information you voluntarily
                share with the Nova Gen team through our communication channels.
              </p>
              <p>
                We do not intentionally request sensitive personal information such as medical
                records, religious beliefs, or political opinions through our standard membership
                form. Please avoid submitting such information unless it is specifically requested
                for a clearly explained purpose.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                3. How We Collect Your Information
              </h2>
              <p>We collect information when you:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Complete our membership or registration forms.</li>
                <li>Participate in community activities, challenges, events, or programmes.</li>
                <li>Contact us through email, WhatsApp, or our social media channels.</li>
                <li>Submit feedback, project information, or other materials.</li>
                <li>
                  Voluntarily provide information for a specific opportunity or collaboration.
                </li>
              </ul>
              <p>
                We may also receive limited information through event registration platforms or
                partner programmes when you choose to participate in them.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                4. How We Use Your Information
              </h2>
              <p>
                We use your information for legitimate community and operational purposes,
                including:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Processing and managing membership applications.</li>
                <li>Maintaining our community membership records.</li>
                <li>Understanding members&apos; skills, interests, and experience.</li>
                <li>Connecting members with relevant people and communities.</li>
                <li>Sharing community announcements, learning resources, and updates.</li>
                <li>Organising events, workshops, sessions, and weekly challenges.</li>
                <li>
                  Identifying relevant collaboration, mentorship, and volunteering opportunities.
                </li>
                <li>Communicating with members about activities they participate in.</li>
                <li>Improving our programmes, services, and community experience.</li>
                <li>Managing partnerships and opportunities that may benefit members.</li>
                <li>Protecting the safety, integrity, and proper operation of the community.</li>
              </ul>
              <p>
                We only use personal information for purposes that are relevant to the reason it was
                collected or another lawful purpose.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                5. Community Communications and Updates
              </h2>
              <p>
                As a member, you may receive important communications relating to your membership,
                community activities, events, programme participation, and operational updates.
              </p>
              <p>Where you separately opt in, we may also send:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Newsletters and learning resources.</li>
                <li>Career and development opportunities.</li>
                <li>Event announcements.</li>
                <li>Community campaigns and activities.</li>
                <li>Other relevant updates from Nova Gen.</li>
              </ul>
              <p>
                You may opt out of optional promotional emails at any time by following the
                unsubscribe instructions or contacting us. Leaving an optional mailing list does not
                automatically end your Nova Gen membership.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                6. Brand Partnerships and External Opportunities
              </h2>
              <p>
                Nova Gen may collaborate with brands, organisations, businesses, institutions, and
                other partners to provide opportunities such as:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Ambassador programmes.</li>
                <li>Brand campaigns and collaborations.</li>
                <li>Internships and career opportunities.</li>
                <li>Scholarships and learning programmes.</li>
                <li>Competitions and sponsored activities.</li>
                <li>Events, workshops, and mentorship programmes.</li>
                <li>Product testing and community engagement opportunities.</li>
              </ul>
              <p>
                We may use your skills, interests, experience, and publicly shared professional
                profiles to identify opportunities that may be relevant to you.
              </p>
              <p>
                Your personal contact information and other identifiable membership details will not
                be shared with an external partner for its own recruitment, marketing, or
                promotional purposes without your specific permission, unless another lawful basis
                applies and you have been properly informed.
              </p>
              <p>
                Where a particular opportunity requires us to share your information, we will
                explain what information is needed, who will receive it, and why. You will be asked
                for permission where consent is the applicable lawful basis.
              </p>
              <p>
                Partners who receive information under an agreed arrangement are expected to handle
                it responsibly and in accordance with applicable data protection requirements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                7. When We Share Your Information
              </h2>
              <p>We do not sell your personal information.</p>
              <p>We may share limited information in the following circumstances:</p>
              <h3 className="pt-2 text-base font-semibold text-foreground">
                Within the Nova Gen Team
              </h3>
              <p>
                Authorised team members may access relevant information when necessary to manage
                memberships, organise activities, communicate with members, and coordinate community
                programmes.
              </p>
              <h3 className="pt-2 text-base font-semibold text-foreground">Service Providers</h3>
              <p>
                We may use trusted third-party platforms to operate our website, collect forms,
                store information, communicate with members, and manage community activities. These
                providers may process information on our behalf as necessary to provide their
                services.
              </p>
              <h3 className="pt-2 text-base font-semibold text-foreground">External Partners</h3>
              <p>
                Information may be shared with a brand, organisation, or partner for a specific
                opportunity only after the required permission has been obtained or another lawful
                basis has been established.
              </p>
              <h3 className="pt-2 text-base font-semibold text-foreground">
                Legal and Safety Requirements
              </h3>
              <p>
                We may disclose information where required by law, a valid legal process, or a
                legitimate need to protect the rights, safety, and security of Nova Gen, its
                members, or other individuals.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                8. Third-Party Platforms and Services
              </h2>
              <p>
                Nova Gen may use third-party services to support its operations. These may include:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Tally: Membership forms and information collection.</li>
                <li>Vercel: Website hosting and related website infrastructure.</li>
                <li>WhatsApp: Community communication and group activities.</li>
                <li>X and LinkedIn: Public updates and professional networking.</li>
                <li>Email service providers: Sending community communications and updates.</li>
              </ul>
              <p>
                These services may process certain information under their own privacy policies and
                terms. When you use external platforms, their own privacy practices also apply. We
                encourage you to review the privacy policies of the services you use.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                9. Public Community Spaces
              </h2>
              <p>
                Some Nova Gen activities take place in WhatsApp groups, social media platforms,
                online events, and other shared spaces.
              </p>
              <p>
                Information you voluntarily post in these spaces may be visible to other
                participants. Other members may be able to view, save, copy, or share content you
                post.
              </p>
              <p>
                Please avoid posting private information, passwords, financial details, or other
                sensitive information in public or shared community spaces. Nova Gen cannot
                guarantee the privacy of information that you voluntarily disclose to other members
                in these spaces.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                10. Data Storage and Retention
              </h2>
              <p>
                We retain personal information only for as long as reasonably necessary to fulfil
                the purposes for which it was collected, meet applicable legal obligations, resolve
                disputes, and maintain appropriate community records.
              </p>
              <p>Membership information may be retained while your membership remains active.</p>
              <p>
                If you leave the community or request the deletion of your information, we will
                review and delete or anonymise information that is no longer required, subject to
                applicable legal, security, and legitimate record-keeping requirements.
              </p>
              <p>
                Information relating to specific programmes, events, partnerships, or opportunities
                may be retained for the period necessary to administer those activities.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                11. How We Protect Your Information
              </h2>
              <p>
                We take reasonable technical and organisational measures to protect personal
                information against unauthorised access, disclosure, alteration, loss, or misuse.
              </p>
              <p>
                These measures may include limiting access to authorised team members, using trusted
                service providers, and taking reasonable steps to protect accounts and stored
                information.
              </p>
              <p>
                However, no online platform, storage system, or method of electronic transmission
                can be guaranteed to be completely secure. If a personal data breach occurs, we will
                take appropriate steps in accordance with applicable data protection requirements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                12. Your Privacy Rights
              </h2>
              <p>Subject to applicable law, you may have the right to:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <span className="font-semibold text-foreground">Access:</span> Request
                  confirmation of whether we hold or process your personal information and request
                  access to it.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Correction:</span> Ask us to
                  correct inaccurate or incomplete information.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Deletion:</span> Request the
                  deletion of personal information where applicable.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Withdraw Consent:</span> Withdraw
                  consent where we rely on consent to process your information.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Object:</span> Object to certain
                  types of personal information processing.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Restrict Processing:</span>{" "}
                  Request that certain processing activities be restricted where the law allows.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Data Portability:</span> Request a
                  copy of certain information in a usable format, where applicable.
                </li>
                <li>
                  <span className="font-semibold text-foreground">Complain:</span> Lodge a complaint
                  with the relevant data protection authority.
                </li>
              </ul>
              <p>
                To exercise any of these rights, contact us using the details in the Contact Us
                section. Withdrawing consent does not affect processing that took place lawfully
                before the withdrawal. It may also affect our ability to provide a particular
                optional service or opportunity.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                13. Children&apos;s Privacy
              </h2>
              <p>
                Nova Gen is intended for young people. We take particular care when handling
                information relating to children and individuals who may not have the legal capacity
                to provide consent independently.
              </p>
              <p>
                Where applicable law requires parental or guardian consent or additional safeguards,
                we will take appropriate steps before processing that individual&apos;s personal
                information. We do not knowingly collect personal information from children in
                circumstances where doing so would be unlawful.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                14. International Data Transfers
              </h2>
              <p>
                Some third-party platforms and service providers we use may store or process
                information outside Nigeria. Where personal information is transferred
                internationally, we will take appropriate steps to ensure that the transfer is
                handled in accordance with applicable data protection requirements.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                15. Cookies and Website Information
              </h2>
              <p>
                Our website or its hosting infrastructure may use cookies, similar technologies, or
                technical logs to support website functionality, security, and performance. Where
                analytics, advertising, or other optional tracking technologies are introduced, we
                will provide appropriate information and obtain consent where required.
              </p>
              <p>
                You can manage cookies through your browser settings, although disabling certain
                cookies may affect website functionality.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">
                16. Changes to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy when our community activities, services,
                technology, or legal obligations change. When updates are made, we will revise the
                Last Updated date on this page. Where a change materially affects how we use
                personal information, we will take appropriate steps to communicate the change to
                affected members. We encourage members to review this page periodically.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-2xl font-medium text-foreground">17. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, want to exercise your privacy
                rights, or have concerns about how your information is handled, please contact us.
              </p>
              <div className="rounded-lg border border-line bg-surface p-5 text-sm">
                <p className="font-semibold text-foreground">Nova Gen Community</p>
                <p className="mt-1">
                  Website:{" "}
                  <a
                    href={SITE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-[#098A36] underline-offset-4 hover:underline"
                  >
                    {SITE.websiteUrl}
                  </a>
                </p>
                <p className="mt-1">
                  Email:{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="break-all text-[#098A36] underline-offset-4 hover:underline"
                  >
                    {SITE.email}
                  </a>
                </p>
                <p className="mt-1">
                  X:{" "}
                  <a
                    href={SITE.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-[#098A36] underline-offset-4 hover:underline"
                  >
                    https://x.com/novagenhq
                  </a>
                </p>
              </div>
              <p>
                We will review and respond to privacy-related enquiries within the timeframe
                required by applicable law.
              </p>
            </section>

            <div className="border-t border-line pt-6 text-foreground">
              <p>
                Your information helps us build a stronger community. We are committed to treating
                it with care, respect, and responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
