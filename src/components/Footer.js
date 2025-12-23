import { socialLinks } from '../data';
import PageLinks from './PageLinks';

const Footer = () => {
  return (
    <>
      <footer class="section footer">
       <PageLinks parentClass='footer-links' itemClass='footer-link'></PageLinks>
        <ul class="footer-icons">
          {socialLinks.map((sociallink) => {
            return (
              <li key={sociallink.id}>
                <a
                  href={sociallink.href}
                  target="_blank"
                  rel="noreferrer"
                  class="footer-icon"
                >
                  <i class={sociallink.icon}></i>
                </a>
              </li>
            );
          })}
        </ul>
        <p class="copyright">
          copyright &copy; Backroads travel tours company
          <span id="date">{new Date().getFullYear()}</span> all rights reserved
        </p>
      </footer>
    </>
  );
}

export default Footer
