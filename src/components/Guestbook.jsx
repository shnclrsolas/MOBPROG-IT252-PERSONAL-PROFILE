
import { forwardRef, useRef, useState } from 'react';

const NameInput = forwardRef(function NameInput(props, ref) {
  return <input {...props} ref={ref} />;
});

const initial = {
  name: '',
  email: '',
  purpose: 'Hello',
  message: '',
  agree: false
};

// SOCIAL MEDIA LINKS
const socials = [
  {
    name: 'LinkedIn',
    icon: 'linkedin.png',
    url: 'https://www.linkedin.com/in/sheenaclarissesolas/'
  },
  {
    name: 'GitHub',
    icon: 'github.png',
    url: 'https://github.com/shnclrsolas'
  },
  {
    name: 'Instagram',
    icon: 'instagram.png',
    url: 'https://www.instagram.com/clrsshn/'
  }
];

export default function Guestbook() {
  const [data, setData] = useState(initial);
  const [notice, setNotice] = useState('');
  const ref = useRef(null);

  function change(e) {
    const { name, value, type, checked } = e.target;

    setData(old => ({
      ...old,
      [name]: type === 'checkbox' ? checked : value
    }));

    setNotice('');
  }

  function submit(e) {
    e.preventDefault();

    setNotice(
      `Thank you, ${data.name}! Your demo message is complete. ♡`
    );

    setData(initial);
  }

  return (
    <section className="contact-page">

      <h1>Send me a message ✩</h1>

      <p>
        Have something to say? Feel free to leave a message
        or connect with me through my socials!
      </p>

      <div className="contact-container">

        <form className="contact-form" onSubmit={submit}>

          <button
            type="button"
            className="start-writing"
            onClick={() => ref.current.focus()}
          >
            ✎ Start writing
          </button>

          <label>
            Your Name

            <NameInput
              ref={ref}
              name="name"
              placeholder="Enter your name"
              value={data.name}
              onChange={change}
              required
            />
          </label>

          <label>
            Email Address

            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={data.email}
              onChange={change}
              required
            />
          </label>

          <label>
            Purpose

            <select
              name="purpose"
              value={data.purpose}
              onChange={change}
            >
              <option value="Hello">Just saying hi!</option>
              <option value="Feedback">Feedback</option>
              <option value="Collaboration">Collaboration</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label>
            Message

            <textarea
              name="message"
              placeholder="Write your message here..."
              value={data.message}
              onChange={change}
              required
              rows={5}
              maxLength={500}
            />
          </label>

          <p className="message-counter">
            {data.message.length}/500 characters
          </p>

          <label className="inline contact-agreement">
            <input
              type="checkbox"
              name="agree"
              checked={data.agree}
              onChange={change}
              required
            />

            I understand that this is a demo and
            messages are not saved or sent.
          </label>

          <button type="submit" className="contact-submit">
            Send Message ♡
          </button>

          <p className="contact-notice" role="status">
            {notice}
          </p>

        </form>

      </div>

      {/* SOCIAL MEDIA SECTION */}

      <div className="connect-section">

        <h2>Let's Stay Connected! ✩</h2>

        <p>
          You can also find me on these platforms.
        </p>

        <div className="connect-socials">

          {socials.map(social => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-profile"
            >
              <img
                src={`${import.meta.env.BASE_URL}icons/${social.icon}`}
                alt=""
                className="social-icon"
              />

              <span>{social.name}</span>
            </a>
          ))}

        </div>

      </div>

      <p className="contact-footer">
        With love, Shen ♡
      </p>

    </section>
  );
}
