import { profile } from './profile';

export const identity = {
  name: profile.name,
  email: profile.contact.email,
  location: profile.location,
  links: {
    linkedin: profile.contact.linkedin,
    instagram: profile.contact.instagram,
  },
};
