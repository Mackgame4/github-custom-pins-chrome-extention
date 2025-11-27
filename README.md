# Custom GitHub Pins

## How is this not a feature? 🤷

GitHub lets you pin *six* repos to your profile. Six. Meanwhile, your personal homepage shows you... whatever algorithm thinks you want to see. Trending repos you don't care about. Suggestions you'll never click. But the repos **you** actually want quick access to? Nowhere to be found.

So here we are. A Chrome extension to do what should've been built-in years ago.

## What It Does

- **Pin any GitHub repo** with a button right on the repo page (with a fancy award icon, because why not)
- **See your pinned repos** on your GitHub homepage (you know, where they should be)
- **Manage your pins** through a beautiful gradient popup (way prettier than it needs to be)
- **Unpin repos** with a simple X button when you're done with them

## Installation

1. Clone this repo (or download it, whatever)
2. Open Chrome and go to `chrome://extensions`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select this directory
5. Congratulations, you've just added a feature GitHub forgot to include

## Usage

### Pinning a Repo
1. Navigate to any GitHub repository
2. Look for the "Pin" button with the award icon
3. Click it
4. That's it

### Viewing Your Pins
1. Go to your GitHub homepage (`github.com`)
2. Scroll literally zero pixels
3. Your pinned repos are right there at the top
4. Click to visit, or unpin if you've moved on

### Managing Pins
- Click the extension icon in your toolbar
- Add repos manually if typing URLs is your thing
- Remove repos you no longer need
- Admire the gradient background we definitely spent too much time on

## Features Nobody Asked For But We Added Anyway

- ✨ Design out of sheer stubbornness to make it look good
- 📱 Syncs across all your Chrome browsers (thanks Chrome Storage API)

## Why?

Because sometimes you just want quick access to your favorite repos without diving through bookmarks or search. Is that too much to ask?

Apparently, yes.

So we built this.

You're welcome.

## Tech Stack

- Vanilla JavaScript (because we're not monsters who bundle React into a popup)
- Chrome Extension Manifest V3 (because V2 is deprecated and we're not living in the past)
- CSS gradients that would make a designer weep
- SVG icons that are definitely web accessible

---

*Built with frustration and a little bit of love* 💜

