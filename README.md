# Good form

**[Download Good form for Android](https://github.com/gwetherholt/good-form/releases/latest)**

A simple workout app for Android. It's based on the Fitness app that Lucia and Jason use in GTA 6, but for real life.

I made it just for fun. It's free for anyone to use, and I don't make any money from it.

<p align="center">
  <img src="docs/exercises.gif" width="640" alt="Moving figures doing a goblet squat, a dumbbell row, a push-up and a pull-up">
</p>

| Today | How to do a move | During a workout |
| :---: | :---: | :---: |
| <img src="docs/today.png" width="230" alt="The first screen, with Strength, Cardio and Focus, each with a level and a training window"> | <img src="docs/howto.png" width="230" alt="Goblet squats, with a moving figure and three steps"> | <img src="docs/training.png" width="230" alt="Counting goblet squats, 4 of 10"> |

| Box breathing | Badges | Together |
| :---: | :---: | :---: |
| <img src="docs/breathing.png" width="230" alt="A purple circle that grows and shrinks behind the count"> | <img src="docs/badges.png" width="230" alt="The Achievements page with unlocked and locked badges"> | <img src="docs/together.png" width="230" alt="Two people's week side by side, with a goal they share"> |

## What it does

- Three things to keep up: Strength, Cardio and Focus.
- Strength and Cardio workouts have three parts. Focus is one activity, like yoga, stretching or meditation.
- Each one has a level that goes up over about a week of training and drops if you take too many days off.
- Reminders tell you when a training window opens and before it closes. They're off until you turn them on.
- There are 24 badges for keeping at it and for training together. Each one unlocks a silly hat or frame for your picture.
- A Weight page has your current weight, your goal, a graph and your trend. It's only for you.

## Install it

You need Android 8 or newer.

1. On your phone, open the [newest release](https://github.com/gwetherholt/good-form/releases/latest) and download the file that ends in .apk.
2. Open the file. If Android asks, allow installs from your browser or Files app.
3. Tap **Install**, open the app and type your name.

It isn't on Google Play, so it won't update by itself. To update, download the newer file and install it over the old one.

## Share with a partner (optional)

The app works on its own. To see each other's workouts and send challenges, one of you sets up a free Firebase Realtime Database:

1. Create the database in the Firebase console, in locked mode.
2. In the app, open **Together** and tap **Copy the rules**. Paste them on the database's **Rules** tab and publish them.
3. Paste the database's address into the app and tap **Connect it**.
4. Send your partner the pairing code. Anyone who has the code can see what you share, so send it only to them.

## Your data

Your workouts are saved on your phone. If you turn on sharing, your name, workouts, reps, levels and the hat and frame you wear go to your own database. Your picture goes there only if you choose to show it on Together, and anyone with your pairing code can see it. Your body weight, weight goal and dumbbell weights are never shared.

## Credit

This is an unofficial fan project. It isn't made by, endorsed by or connected to Rockstar Games or Take-Two Interactive. Grand Theft Auto and its characters belong to them, and I don't claim any rights to them. The app has no artwork, code or sound from the game.

The app comes as is, so please train at your own pace.
