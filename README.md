# Raja Mantri Chor Sipahi

A pass-the-phone version of the traditional Indian four-player game, in English and Hindi. One phone, four players, no sign-up and no server.

**Play it online:** [raja-mantri-chor-sipahi-one.vercel.app](https://raja-mantri-chor-sipahi-one.vercel.app/)

<p align="center">
  <img src="docs/screenshots/welcome.png" width="23%" alt="Welcome screen with the throne scene and the four characters">
  <img src="docs/screenshots/cards.png" width="23%" alt="Card selection screen with four face-down cards">
  <img src="docs/screenshots/results.png" width="23%" alt="Round result screen with the four role cards revealed">
  <img src="docs/screenshots/final.png" width="23%" alt="Final scoreboard with the winner as the Raja">
</p>

## How the game works

1. Four players enter their names and choose 5, 10, 15 or 20 rounds.
2. Each round, four face-down cards are dealt. The roles Raja, Mantri, Sipahi and Chor are shuffled at random. Players pick a card one by one, see only their own role, tap Done and pass the phone.
3. The Raja is announced ("Raja main hoon!"). The Mantri then guesses which of the two remaining players is the Chor.
4. Points: Raja 1000, Mantri 800, Sipahi 500, Chor 0. If the Mantri guesses wrong, the Chor takes the Mantri's 800 and the Mantri gets 0.
5. After the last round, the player with the most points wins. On the final scoreboard, first place is the Raja, second is the Mantri, third is the Sipahi and fourth is the Chor. Players with equal points share the same rank.

## Features

- **Secret card flow:** only the player holding the phone sees their role. The card flips back after Done and is marked as taken. A short lock after Done stops accidental double taps.
- **English and Hindi:** a language switch on the first screens. All text lives in separate translation files, and the fonts support both Latin and Devanagari.
- **Round tracking and scores:** points add up across rounds, and ties at the end are handled.
- **Resume after refresh:** the names, rounds and scores are saved in the browser. A round in progress restarts from card picking, so secret roles are never stored.
- **Original artwork:** the four characters, the throne scene, the garland and the jail scenes are hand-written SVG drawings.
- **Sound with a mute button:** card flip, done, shuffle, win and lose sounds.
- **Small, meaningful animations:** card flip, result pop-in, confetti on a correct guess and a one-by-one conversation between Raja and Mantri. They are switched off for people who ask their device for reduced motion.
- **Accessibility basics:** works with the keyboard, visible focus outlines, tap targets of at least 48 pixels, readable colour contrast, and the current player's turn is announced to screen readers.
- **Phone first:** the layout is designed for a phone screen and also works on desktop.

## Tech stack

- HTML5 and CSS3
- Bootstrap 5.3.8 from a CDN, heavily customised with my own colours, fonts, spacing and shapes
- Vanilla JavaScript, with no framework and no build step
- SVG for all illustrations
- Google Fonts: Yatra One, Mukta and Kalam

## Project structure

- `index.html`: all screens of the game as sections of one page
- `css/style.css`: palette, Bootstrap overrides, cards, screens and animations
- `js/game-logic.js`: the game rules (shuffle, dealing roles, scoring, winners and ranking), with no screen code
- `js/app.js`: the screens, the game state, the secret card flow, sounds and saved games
- `js/i18n.js` and `js/i18n-hi.js`: English and Hindi texts and the `t()` translation function
- `assets/`: SVG illustrations and the sound files
- `docs/screenshots/`: the pictures used in this README

## Run it on your computer

1. Download this project, or clone it with `git clone https://github.com/yash-06112006/raja-mantri-chor-sipahi.git`
2. Open `index.html` in a browser. You can also open the folder in VS Code and use the Live Server extension.
3. An internet connection is needed once to load Bootstrap and the fonts.

## Credits

- Sound effects: Casino Audio and Music Jingles by Kenney (kenney.nl), licensed CC0.
- Fonts: Yatra One, Mukta and Kalam from Google Fonts, licensed under the SIL Open Font License.
- Bootstrap is licensed under the MIT license.
- All illustrations are original SVG artwork made for this project.

## Limits

This version is deliberately single-device. It has no accounts and no online multiplayer.

## License

The code and illustrations are released under the MIT License. See the `LICENSE` file.

Built by Yash Sharma ([yash-06112006](https://github.com/yash-06112006)).