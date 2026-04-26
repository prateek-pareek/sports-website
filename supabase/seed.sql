insert into public.stories (id, slug, title, excerpt, content, category, section, read_time, author)
values
  (
    'hero-1',
    'big-derby-dramatic-last-minute-winner',
    'Big Derby Ends in Dramatic Last-Minute Winner',
    'A tactical battle turned chaotic in extra time as the away side snatched all three points in front of a sold-out crowd.',
    'The derby delivered everything fans hoped for: intensity, tactical chess, and late drama. Both managers adjusted shape repeatedly to control midfield, but the game opened up after the 75th minute. A stoppage-time transition led to the winning goal, sparking wild celebrations from the away supporters.',
    'Football',
    'hero',
    '6 min read',
    'Arjun Mehta'
  ),
  (
    '1',
    'star-all-rounder-returns-for-decisive-t20-clash',
    'Star All-Rounder Returns for Decisive T20 Clash',
    'Team management confirms full fitness ahead of playoff race.',
    'After weeks of rehab, the all-rounder has rejoined full training. The coaching staff believes his return restores balance to both batting depth and death-over options, making this fixture a must-watch.',
    'Cricket',
    'trending',
    '4 min read',
    'Nisha Kapoor'
  ),
  (
    '2',
    'grand-slam-upset-unseeded-teen-beats-former-champion',
    'Grand Slam Upset: Unseeded Teen Beats Former Champion',
    'A fearless performance stunned the center court audience.',
    'The teenager played with remarkable composure, taking the ball early and disrupting rhythm from the baseline. With this win, she enters her first major quarterfinal and becomes one of the stories of the tournament.',
    'Tennis',
    'trending',
    '5 min read',
    'Rahul Sinha'
  ),
  (
    '3',
    'nba-playoff-preview-3-matchups-decide-round-1',
    'NBA Playoff Preview: 3 Matchups That Will Decide Round 1',
    'From pace to perimeter defense, here are the key battles.',
    'Playoff basketball often comes down to adjustments and matchup hunting. Analysts are focused on transition defense, half-court shot creation, and bench rotation minutes as the primary factors in this series.',
    'Basketball',
    'trending',
    '7 min read',
    'Priya Rao'
  ),
  (
    '4',
    'wwe-title-picture-changes-after-shock-main-event-finish',
    'WWE Title Picture Changes After Shock Main Event Finish',
    'A disputed decision leaves fans split and a rematch looming.',
    'The controversial ending has changed the championship conversation overnight. Promos and backstage segments are expected to build toward a high-profile rematch in the next premium event cycle.',
    'WWE',
    'trending',
    '3 min read',
    'Kabir Anand'
  ),
  (
    '5',
    'transfer-window-live-top-clubs-track-midfield-targets',
    'Transfer Window Live: Top Clubs Track Midfield Targets',
    'Negotiations intensify as deadline day approaches.',
    'Scouting teams have narrowed their shortlist to two profiles: a deep playmaker and a high-press runner. Sources indicate initial contact has begun, with final bids expected in the final week of the window.',
    'Football',
    'latest',
    '5 min read',
    'Ishita Nair'
  ),
  (
    '6',
    'f1-team-principal-addresses-upgrade-concerns',
    'Formula 1 Team Principal Addresses Upgrade Concerns',
    'The latest package is expected to debut next race weekend.',
    'Engineers remain confident the incoming update resolves aerodynamic instability reported over long stints. The team principal emphasized patience, noting that correlation checks are still ongoing.',
    'F1',
    'latest',
    '4 min read',
    'Ayaan Shah'
  ),
  (
    '7',
    'badminton-finals-top-seed-sets-up-title-match',
    'Badminton Finals: Top Seed Sets Up Blockbuster Title Match',
    'A clinical semi-final display keeps the title dream alive.',
    'Sharp net play and disciplined defense helped the top seed control key moments. The final is expected to be a tactical contest between two players in strong recent form.',
    'Badminton',
    'latest',
    '4 min read',
    'Sara Khan'
  ),
  (
    '8',
    'esports-major-underdogs-dominate-group-stage',
    'Esports Major: Underdogs Dominate Group Stage',
    'Analysts call it one of the most surprising runs this season.',
    'Aggressive drafting and clean objective control powered the underdogs through the group stage. Their momentum now makes them a serious threat heading into the knockout bracket.',
    'Esports',
    'latest',
    '6 min read',
    'Dev Malhotra'
  )
on conflict (id) do update set
  slug = excluded.slug,
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  category = excluded.category,
  section = excluded.section,
  read_time = excluded.read_time,
  author = excluded.author;
