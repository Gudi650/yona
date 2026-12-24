-- Copy the current site.ts content into the database.
-- Safe to run again: old rows are cleared first.

TRUNCATE admins, contact, programs, stories, team, numbers, reports, gallery
  RESTART IDENTITY;

INSERT INTO contact (id, phone, email, whatsapp, instagram, office) VALUES (
  1,
  '+255 717 651 609',
  'hello@yonafoundation.or.tz',
  '+255 717 651 609',
  '@yonafoundation_tz',
  'Tanzania'
);

INSERT INTO programs (slug, number, title, lines, text, supports, who, how, photo, sort_order) VALUES
(
  'digital-education',
  '01',
  'Digital Education & Skills',
  ARRAY['Digital Education', '& Skills'],
  'Digital literacy and technology-based learning for youth.',
  ARRAY[
    'Promote digital literacy.',
    'Bridge the digital divide with learning resources, mentorship, and tools.',
    'Practical learning, applied with mentorship and community work.'
  ],
  'Young people in Tanzania, especially in rural and underserved areas.',
  'Training, mentorship, and practical learning, together with community partners.',
  '/images/classroom.jpg',
  1
),
(
  'entrepreneurship',
  '02',
  'Entrepreneurship & Innovation',
  ARRAY['Entrepreneurship', '& Innovation'],
  'Practical skills for online and local economic opportunities.',
  ARRAY['Practical skills for online and local economic opportunities.'],
  'Young people in Tanzania, especially in rural and underserved areas.',
  'Training, mentorship, and practical learning, together with community partners.',
  '/images/classroom.jpg',
  2
),
(
  'leadership',
  '03',
  'Leadership & Capacity Building',
  ARRAY['Leadership &', 'Capacity Building'],
  'Programs that grow responsible, impactful future leaders.',
  ARRAY['Programs that grow responsible, impactful future leaders.'],
  'Young people in Tanzania, especially in rural and underserved areas.',
  'Training, mentorship, and practical learning, together with community partners.',
  '/images/classroom.jpg',
  3
),
(
  'community',
  '04',
  'Community Development & Social Impact',
  ARRAY['Community Development', '& Social Impact'],
  'Supporting underserved communities through hands-on projects.',
  ARRAY['Supporting underserved communities through hands-on projects.'],
  'Young people in Tanzania, especially in rural and underserved areas.',
  'Training, mentorship, and practical learning, together with community partners.',
  '/images/classroom.jpg',
  4
),
(
  'environment',
  '05',
  'Environmental Awareness & Sustainability',
  ARRAY['Environmental Awareness', '& Sustainability'],
  'Youth action for conservation and a healthier planet.',
  ARRAY['Youth action for conservation and a healthier planet.'],
  'Young people in Tanzania, especially in rural and underserved areas.',
  'Training, mentorship, and practical learning, together with community partners.',
  '/images/classroom.jpg',
  5
);

INSERT INTO stories (slug, title, date, place, text, body, photo, sort_order) VALUES
(
  'saturday-at-the-laptop',
  'Saturday at the laptop',
  '12 Mar 2026',
  'Mwanza',
  'Students wrote a CV and sent a first email.',
  'On a Saturday morning in Mwanza, Form Four students opened a shared laptop and practised the week''s skills: a one-page CV, an email address, and a short message to a mentor. Two stayed back to help the next group log in.',
  'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80',
  1
),
(
  'market-day-for-founders',
  'Market day for founders',
  '02 Feb 2026',
  NULL,
  'Twelve young makers sold what they had made.',
  'Twelve young makers laid out what they had made and sold it on market day. They set a price, spoke with buyers, and counted the money at the end.',
  'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=1400&q=80',
  2
),
(
  'a-school-garden-day',
  'A school garden day',
  '18 Jan 2026',
  NULL,
  'Youth planted shade trees and set a watering rota.',
  'Youth planted shade trees in the school yard and wrote a watering rota, so the trees would still be looked after after the day ended.',
  'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1400&q=80',
  3
);

INSERT INTO team (slug, name, role, photo, sort_order) VALUES
(
  'amina-juma',
  'Amina Juma',
  'Executive Director',
  'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80',
  1
),
(
  'joseph-mwita',
  'Joseph Mwita',
  'Programs Lead',
  'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=800&q=80',
  2
),
(
  'neema-charles',
  'Neema Charles',
  'Community Coordinator',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
  3
),
(
  'daniel-kato',
  'Daniel Kato',
  'Training Lead',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
  4
);

INSERT INTO numbers (slug, number, label, sort_order) VALUES
('youth-trained', '1,240', 'youth trained', 1),
('communities-reached', '18', 'communities reached', 2),
('projects-completed', '32', 'projects completed', 3),
('partners', '14', 'partners', 4);

INSERT INTO reports (slug, name, year, file, sort_order) VALUES
('annual-report', 'Annual report', '2025', NULL, 1),
('digital-skills-brief', 'Digital skills brief', '2025', NULL, 2),
('community-projects-update', 'Community projects update', '2026', NULL, 3);

INSERT INTO gallery (slug, label, photo, sort_order) VALUES
('digital-lab', 'Digital lab', 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80', 1),
('training-room', 'Training room', 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=80', 2),
('youth-circle', 'Youth circle', 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1400&q=80', 3),
('group-work', 'Group work', 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80', 4),
('market-day', 'Market day', 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=1400&q=80', 5),
('new-trees', 'New trees', 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1400&q=80', 6),
('mentors', 'Mentors', 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=80', 7),
('workshop', 'Workshop', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80', 8),
('community-day', 'Community day', 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=80', 9);
