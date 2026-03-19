import React from 'react';
import SectionHeading from '../ui/SectionHeading';

const CookiesPolicy: React.FC = () => {
  return (
    <div style={{ background: '#050608', minHeight: '100vh', paddingTop: '150px', paddingBottom: '100px' }}>
      <div className="container">
        <SectionHeading
          label="Legal"
          title={<>Cookies <span style={{ background: 'linear-gradient(90deg, #FF7A00, #FFB800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Policy</span></>}
          subtitle="Last updated: March 18, 2026"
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
            This Cookies Policy explains what Cookies are and how We use them. You should read this policy so You can understand what type of cookies We use, or the information We collect using Cookies and how that information is used.
          </p>

          <p style={{ marginBottom: '24px' }}>
            Cookies do not typically contain any information that personally identifies a user, but personal information that We store about You may be linked to the information stored in and obtained from Cookies. For further information on how We use, store and keep your personal data secure, see our Privacy Policy.
          </p>

          <p style={{ marginBottom: '48px' }}>
            We do not store sensitive personal information, such as mailing addresses, account passwords, etc. in the Cookies We use.
          </p>

          <h3 style={sectionTitleStyle}>Interpretation and Definitions</h3>
          <h4 style={subsectionTitleStyle}>Interpretation</h4>
          <p style={{ marginBottom: '24px' }}>
            The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
          </p>

          <h4 style={subsectionTitleStyle}>Definitions</h4>
          <p style={{ marginBottom: '16px' }}>For the purposes of this Cookies Policy:</p>
          <ul style={listStyle}>
            <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Cookies Policy) refers to StriventAI, 611 Wilshire Blvd, Suite 900, LA, CA 90017, USA.</li>
            <li><strong>Cookies</strong> means small files that are placed on Your computer, mobile device or any other device by a website, containing details of your browsing history on that website among its many uses.</li>
            <li><strong>Website</strong> refers to striventai.com, accessible from https://striventai.com/.</li>
            <li><strong>You</strong> means the individual accessing or using the Website, or a company, or any legal entity on behalf of which such individual is accessing or using the Website, as applicable.</li>
          </ul>

          <h3 style={sectionTitleStyle}>The use of the Cookies</h3>
          <h4 style={subsectionTitleStyle}>Type of Cookies We Use</h4>
          <p style={{ marginBottom: '24px' }}>
            Cookies can be "Persistent" or "Session" Cookies. Persistent Cookies remain on your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close your web browser.
          </p>

          <p style={{ marginBottom: '24px' }}>
            Where required by law, We will request your consent before using Cookies that are not strictly necessary. Strictly necessary Cookies are used to provide the Website and cannot be switched off in our systems.
          </p>

          <p style={{ marginBottom: '16px' }}>We use both session and persistent Cookies for the purposes set out below:</p>

          <div style={{ marginBottom: '40px' }}>
            <h5 style={smallHeaderStyle}>Necessary / Essential Cookies</h5>
            <p style={{ marginBottom: '8px' }}><strong>Type:</strong> Session Cookies</p>
            <p style={{ marginBottom: '8px' }}><strong>Administered by:</strong> Us</p>
            <p><strong>Purpose:</strong> These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.</p>
          </div>

          <div style={{ marginBottom: '40px' }}>
            <h5 style={smallHeaderStyle}>Functionality Cookies</h5>
            <p style={{ marginBottom: '8px' }}><strong>Type:</strong> Persistent Cookies</p>
            <p style={{ marginBottom: '8px' }}><strong>Administered by:</strong> Us</p>
            <p><strong>Purpose:</strong> These Cookies allow Us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.</p>
          </div>

          <h3 style={sectionTitleStyle}>Your Choices Regarding Cookies</h3>
          <p style={{ marginBottom: '24px' }}>
            If You prefer to avoid the use of Cookies on the Website, first You must disable the use of Cookies in your browser and then delete the Cookies saved in your browser associated with the Website. You may use this option for preventing the use of Cookies at any time.
          </p>

          <p style={{ marginBottom: '24px' }}>
            If You do not accept Our Cookies, You may experience some inconvenience in your use of the Website and some features may not function properly.
          </p>

          <p style={{ marginBottom: '24px' }}>
            If You'd like to delete Cookies or instruct your web browser to delete or refuse Cookies, please visit the help pages of your web browser.
          </p>

          <ul style={listStyle}>
            <li>For the Chrome web browser, please visit this page from Google: <a href="https://support.google.com/accounts/answer/32050" target="_blank" rel="noopener noreferrer" style={{ color: '#FF7A00' }}>https://support.google.com/accounts/answer/32050</a></li>
            <li>For the Microsoft Edge browser, please visit this page from Microsoft: <a href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" style={{ color: '#FF7A00' }}>https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09</a></li>
            <li>For the Firefox web browser, please visit this page from Mozilla: <a href="https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored" target="_blank" rel="noopener noreferrer" style={{ color: '#FF7A00' }}>https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored</a></li>
            <li>For the Safari web browser, please visit this page from Apple: <a href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer" style={{ color: '#FF7A00' }}>https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac</a></li>
          </ul>

          <h3 style={sectionTitleStyle}>Changes to this Cookies Policy</h3>
          <p style={{ marginBottom: '24px' }}>
            We may update this Cookies Policy from time to time. The "Last updated" date at the top indicates when it was last revised.
          </p>

          <h3 style={sectionTitleStyle}>Contact Us</h3>
          <p style={{ marginBottom: '16px' }}>If you have any questions about this Cookies Policy, You can contact us:</p>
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

const smallHeaderStyle: React.CSSProperties = {
  fontFamily: "'Sora', sans-serif",
  color: '#FF7A00',
  fontSize: '1rem',
  fontWeight: 700,
  marginTop: '24px',
  marginBottom: '12px',
  textTransform: 'uppercase',
  letterSpacing: '0.05em'
};

const listStyle: React.CSSProperties = {
  listStyleType: 'disc',
  paddingLeft: '24px',
  marginBottom: '32px'
};

export default CookiesPolicy;
