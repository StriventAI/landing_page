import React from 'react';
import SectionHeading from '../ui/SectionHeading';

const TermsAndConditions: React.FC = () => {
  return (
    <div style={{ background: '#050608', minHeight: '100vh', paddingTop: '150px', paddingBottom: '100px' }}>
      <div className="container">
        <SectionHeading
          label="Legal"
          title={<>Terms <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>& Conditions</span></>}
          subtitle="Last updated: March 17, 2026"
          align="center"
          marginBottom={80}
        />

        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '32px',
          padding: '60px',
          backdropFilter: 'blur(10px)',
          color: '#A3AAB4',
          fontFamily: "'Inter', sans-serif",
          lineHeight: '1.8',
          fontSize: '1.05rem'
        }}>
          <p style={{ marginBottom: '32px' }}>
            Please read these terms and conditions carefully before using Our Service.
          </p>

          <h3 style={sectionTitleStyle}>Interpretation and Definitions</h3>
          <h4 style={subsectionTitleStyle}>Interpretation</h4>
          <p style={{ marginBottom: '24px' }}>
            The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
          </p>

          <h4 style={subsectionTitleStyle}>Definitions</h4>
          <p style={{ marginBottom: '16px' }}>For the purposes of these Terms and Conditions:</p>
          <ul style={listStyle}>
            <li><strong>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
            <li><strong>Country</strong> refers to: California, United States</li>
            <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in these Terms and Conditions) refers to StriventAI, 611 Wilshire Blvd, Suite 900 Los Angeles, CA 90017 United States.</li>
            <li><strong>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
            <li><strong>Service</strong> refers to the Website.</li>
            <li><strong>Terms and Conditions</strong> (also referred to as "Terms") means these Terms and Conditions, including any documents expressly incorporated by reference, which govern Your access to and use of the Service and form the entire agreement between You and the Company.</li>
            <li><strong>Website</strong> refers to striventai.com, accessible from https://striventai.com/</li>
            <li><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
          </ul>

          <h3 style={sectionTitleStyle}>Acknowledgment</h3>
          <p style={{ marginBottom: '24px' }}>
            These are the Terms and Conditions governing the use of this Service and the agreement between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
          </p>
          <p style={{ marginBottom: '24px' }}>
            Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
          </p>
          <p style={{ marginBottom: '24px' }}>
            By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.
          </p>
          <p style={{ marginBottom: '24px' }}>
            You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.
          </p>

          <h3 style={sectionTitleStyle}>Links to Other Websites</h3>
          <p style={{ marginBottom: '24px' }}>
            Our Service may contain links to third-party websites or services that are not owned or controlled by the Company.
          </p>
          <p style={{ marginBottom: '24px' }}>
            The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You further acknowledge and agree that the Company shall not be responsible or liable for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services.
          </p>

          <h3 style={sectionTitleStyle}>Termination</h3>
          <p style={{ marginBottom: '24px' }}>
            We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.
          </p>
          <p style={{ marginBottom: '24px' }}>
            Upon termination, Your right to use the Service will cease immediately.
          </p>

          <h3 style={sectionTitleStyle}>Limitation of Liability</h3>
          <p style={{ marginBottom: '24px' }}>
            Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of these Terms and Your exclusive remedy shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.
          </p>

          <h3 style={sectionTitleStyle}>"AS IS" and "AS AVAILABLE" Disclaimer</h3>
          <p style={{ marginBottom: '24px' }}>
            The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company disclaims all warranties, whether express, implied, statutory or otherwise.
          </p>

          <h3 style={sectionTitleStyle}>Governing Law</h3>
          <p style={{ marginBottom: '24px' }}>
            The laws of the Country, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.
          </p>

          <h3 style={sectionTitleStyle}>Disputes Resolution</h3>
          <p style={{ marginBottom: '24px' }}>
            If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.
          </p>

          <h3 style={sectionTitleStyle}>Changes to These Terms and Conditions</h3>
          <p style={{ marginBottom: '24px' }}>
            We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect.
          </p>
          <p style={{ marginBottom: '24px' }}>
            By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, please stop using the Service.
          </p>

          <h3 style={sectionTitleStyle}>Contact Us</h3>
          <p style={{ marginBottom: '16px' }}>If you have any questions about these Terms and Conditions, You can contact us:</p>
          <ul style={listStyle}>
            <li>By email: connect@striventai.com</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: "'Sora', sans-serif",
  color: '#ffffff',
  fontSize: '1.5rem',
  fontWeight: 700,
  marginTop: '48px',
  marginBottom: '24px',
  borderBottom: '1px solid rgba(255, 122, 0, 0.2)',
  paddingBottom: '12px',
  display: 'inline-block'
};

const subsectionTitleStyle: React.CSSProperties = {
  fontFamily: "'Sora', sans-serif",
  color: '#ffffff',
  fontSize: '1.2rem',
  fontWeight: 600,
  marginTop: '32px',
  marginBottom: '16px'
};

const listStyle: React.CSSProperties = {
  listStyleType: 'disc',
  paddingLeft: '24px',
  marginBottom: '32px'
};

export default TermsAndConditions;
