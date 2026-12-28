# Code Summit

A game that teaches coding from the very start to advanced topics. You climb 11 camps and 66 levels. Each level has a short lesson, a quick question and a task, and most tasks have you write real code and run it in the page.

It mainly teaches JavaScript, HTML and CSS, with a first look at SQL, Git and Python.

## Play it

Download both files into the same folder and open `index.html` in a browser. There is nothing to install.

Progress is saved in the browser you play in. With Google sign-in switched on, players can also save it to an account.

## Files

- `index.html`: the game itself (the map, the editor, the code runner and the look)
- `lessons.js`: every lesson, question and task. Edit this file to change or add to the levels
- `config.js`: the settings that switch on Google sign-in
- `remind/`: calendar files for the practice reminder, one for each time
- `firestore.rules`: the rules that keep each player's saved progress private

## Switching on Google sign-in

1. Create a project at the Firebase console and add a web app to it.
2. In Authentication, enable the Google provider and add the site's domain to the authorized domains.
3. Create a Firestore database in production mode and publish the contents of `firestore.rules` as its rules.
4. Put the web app's settings in `config.js`, as `window.FIREBASE_CONFIG = { ... };`
