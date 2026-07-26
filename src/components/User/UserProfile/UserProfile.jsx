import React, { useEffect, useRef, useState } from 'react';
import { FaCamera, FaUserCog } from 'react-icons/fa';

import Navbar from '../../Navbar/Navbar';
import Footer from '../../../container/Footer/Footer';
import { SubHeading, Reveal } from '../../../components';
import { ACCOUNT } from '../../../constants/account';
import { PLANS } from '../../../constants/plans';
import AccountModal from './AccountModal';

// The four editable fields, declared once. They used to be four near-identical
// blocks of markup, of which only two were ever wired to an input — phone and
// address rendered as read-only boxes even in edit mode, so there was no way
// to correct the address an order would be delivered to.
const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel' },
  {
    name: 'address',
    label: 'Delivery address',
    type: 'text',
    autoComplete: 'street-address',
  },
];

const LABEL =
  'mb-1.5 block font-opensans text-[11px] uppercase tracking-[0.2em] text-graymuted';
const INPUT =
  'w-full rounded-[5px] border border-white/15 bg-[#1a1a1a] p-2.5 font-opensans text-white transition-colors duration-200 focus:border-golden focus:outline-none focus:ring-1 focus:ring-golden/60';
const READONLY =
  'rounded-[5px] border border-white/10 bg-white/[0.03] p-2.5 font-opensans text-white';

function UserProfile() {
  // Seeded from the shared fixture the navbar's account panel also reads, so
  // the two never show a different person. Edits stay local until there is an
  // API to send them to.
  const [user, setUser] = useState(ACCOUNT);

  // Edits are held in a draft and only merged on save. Previously every
  // keystroke wrote straight to `user`, so "Cancel" cancelled nothing — the
  // typed-over name was already the saved name by the time you clicked it.
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState(false);
  const [showAccount, setShowAccount] = useState(false);
  const fileInputRef = useRef(null);

  const isEditing = draft !== null;
  const shown = draft ?? user;
  const plan = PLANS.find((p) => p.name === user.plan);

  // Clear the "saved" note on its own rather than leaving it on screen for the
  // rest of the session.
  useEffect(() => {
    if (!saved) return undefined;
    const timer = setTimeout(() => setSaved(false), 4000);
    return () => clearTimeout(timer);
  }, [saved]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      // The photo follows whichever copy is on screen, so picking one mid-edit
      // is discarded by Cancel along with the rest of the draft.
      const apply = (current) => ({ ...current, image: reader.result });
      if (draft) setDraft(apply);
      else setUser(apply);
    };
    reader.readAsDataURL(file);

    // Let the same file be picked again after a cancel.
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser(draft);
    setDraft(null);
    setSaved(true);
    // Handle form submission logic (e.g. send data to an API)
  };

  return (
    <>
      <Navbar />

      <div className="app__bg section__padding min-h-[70vh] w-full">
        <div className="mx-auto max-w-[1100px]">
          <Reveal variant="blur" className="mb-10">
            <SubHeading title="welcome back" />
            <h1 className="headtext__cormorant">Your Profile</h1>
            <p className="p__opensans mt-2 normal-case text-graymuted">
              Where we deliver, how we reach you, and what your membership is
              worth.
            </p>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
            {/* ------------------------- Identity ------------------------ */}
            <Reveal
              variant="up"
              className="flex flex-col items-center rounded-2xl border border-golden/20 bg-richblack/95 p-7 text-center shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]"
            >
              <div className="relative">
                <img
                  src={shown.image}
                  alt=""
                  className="h-[140px] w-[140px] rounded-full border border-golden/30 object-cover shadow-[0_18px_40px_-18px_rgba(0,0,0,0.95)]"
                />
                {/* The camera used to be a bare icon floating under the photo
                    with no accessible name; it is now a labelled control sat on
                    the edge of the thing it changes. */}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  aria-label="Change profile photo"
                  className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full border border-golden/40 bg-richblack text-golden transition-all duration-300 hover:-translate-y-0.5 hover:border-golden hover:bg-golden/15 focus-visible:border-golden focus-visible:outline-none"
                >
                  <FaCamera size={15} />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </div>

              <h2 className="mt-5 font-cormorant text-[26px] font-bold capitalize tracking-[0.04em] text-white">
                {shown.name}
              </h2>
              <p className="mt-1 break-all font-opensans text-sm text-graymuted">
                {shown.email}
              </p>

              {plan && (
                <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-golden/30 bg-golden/10 px-4 py-1.5 font-opensans text-[11px] uppercase tracking-[0.2em] text-golden">
                  <plan.icon size={12} />
                  {plan.name} member
                </span>
              )}

              <button
                type="button"
                onClick={() => setShowAccount(true)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[5px] border-2 border-golden/60 px-5 py-2.5 font-opensans text-base font-bold uppercase text-golden transition-all duration-300 ease-out hover:-translate-y-[3px] hover:border-golden hover:bg-golden/10"
              >
                <FaUserCog />
                Account &amp; Benefits
              </button>
            </Reveal>

            {/* -------------------------- Details ------------------------ */}
            <Reveal
              variant="up"
              delay={120}
              className="rounded-2xl border border-golden/20 bg-richblack/95 p-7 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-4">
                <h2 className="font-cormorant text-[24px] font-bold capitalize tracking-[0.04em] text-golden">
                  Personal Details
                </h2>
                <p role="status" className="font-opensans text-xs text-graymuted">
                  {saved ? 'Profile updated.' : isEditing ? 'Editing…' : ''}
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {FIELDS.map((field) => (
                    <div
                      key={field.name}
                      className={field.name === 'address' ? 'sm:col-span-2' : ''}
                    >
                      {/* A <label for> only means anything when there is an
                          input to point at; read mode renders the caption as
                          plain text instead. */}
                      {isEditing ? (
                        <>
                          <label
                            htmlFor={field.name}
                            className={LABEL}
                          >
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            id={field.name}
                            name={field.name}
                            value={draft[field.name]}
                            onChange={handleChange}
                            autoComplete={field.autoComplete}
                            required
                            className={INPUT}
                          />
                        </>
                      ) : (
                        <>
                          <span className={LABEL}>{field.label}</span>
                          <p className={READONLY}>{user[field.name]}</p>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  {isEditing ? (
                    <>
                      <button type="submit" className="btn__foody">
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => setDraft(null)}
                        className="rounded-[5px] border-2 border-white/20 px-5 py-2.5 font-opensans text-base font-bold uppercase text-graymuted transition-all duration-300 ease-out hover:border-white/40 hover:text-white"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDraft(user)}
                      className="btn__foody"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>

      <AccountModal
        open={showAccount}
        onClose={() => setShowAccount(false)}
        user={user}
      />

      <Footer />
    </>
  );
}

export default UserProfile;
