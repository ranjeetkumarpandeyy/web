<div align="center">

# 🌼 Unshared feelings / तुम बिन कैसे ?

### *Some things are easier to leave in a letter.*

A collection of unsent words, from Punjab and beyond.

<p>
  <img src="./assets/cats/kitten-2.webp" width="23%" alt="A fluffy kitten peeking over the edge of a cardboard box">
  <img src="./assets/cats/kitten-6.webp" width="23%" alt="A ginger kitten leaping for a feather">
  <img src="./assets/cats/kitten-7.webp" width="23%" alt="A sleepy tuxedo kitten hugging a little teddy bear">
  <img src="./assets/cats/kitten-16.webp" width="23%" alt="Two kittens cuddling cheek to cheek">
</p>

![Letters](https://img.shields.io/badge/179-letters-4b1e46) ![Feelings](https://img.shields.io/badge/7-feelings-f2a20c) ![Songs](https://img.shields.io/badge/30-songs-4b1e46)

[💌 Read the letters](https://ranjeetpandey.xyz) · [🐾 Browse the cats](./assets/cats) · [🐞 Report a problem](https://github.com/ranjeetkumarpandeyy/web/issues)

</div>

---

## 💌 Inside the letterbox

> ਉਸ ਦਿਨ ਤੂੰ ਪੁੱਛਿਆ ਸੀ, ‘ਚਾਹ ਪੀਣੀ ਏ?’ I said I had a train to catch. It was the first time in my life I got to the station early. I wish I’d had the chai.
>
> — A letter to Appi

Unshared feelings / तुम बिन कैसे ? opens with 179 fictional letters, each addressed to a first name. Some switch between Punjabi and English halfway through a thought. Each has its own cat portrait and a song you can play while you read.

| If you want to… | In the letterbox |
| --- | --- |
| 🔎 Find a letter | Search for a name or a word, or pick **Love**, **Longing**, **Friendship**, **Gratitude**, **Regret**, **Grief**, or **Hope**. |
| 🎶 Listen along | Tap **Play preview** on a built-in letter. The music plays right on the card. |
| ✍️ Leave a note | Write up to 500 characters, choose a feeling, and optionally add your own photo or a YouTube or Spotify link. Review it before posting. |
| 🧹 Take it back | Choose **Discard draft** while writing. For a newly posted letter, use **Delete my letter** in the browser you posted from to remove it and its photo. Older letters can be hidden on that device. |
| 🌼 Read in quiet | **Pause motion** stills the falling petals and floating postcard. The site also follows your device’s reduced-motion setting. |

## 🪴 Run it locally

Open `index.html` in your browser. React ships with the project, so there’s no install or build step. To try posting privately on your device, clear `supabaseUrl` and `supabaseKey` in your local copy of `config.js`. The supplied configuration connects to the shared archive.

<details>
<summary><strong>🗂️ A guide to the files</strong></summary>

| File | What lives there |
| --- | --- |
| [letters.js](./letters.js) | The opening letters, their recipients, and their feelings |
| [assets/cats](./assets/cats) | The kitten portraits and archive photos displayed on the cards |
| [songs.js](./songs.js) | Apple Music preview and player URLs for the 30 featured songs |
| [app.js](./app.js) | Letter cards, song pairings, search, composer, and players |
| [styles.css](./styles.css) | The ivory paper, plum ink, marigold petals, and animations |
| [config.js](./config.js) | Creator credit, public Supabase connection settings, and moderation |
| [delete-owned-letter](./supabase/functions/delete-owned-letter/index.ts) | The server function that checks a writer’s private receipt before deleting their letter and photo |

</details>

<details>
<summary><strong>✉️ How shared letters work</strong></summary>

The writer sees their letter on their own device as soon as they post. With moderation enabled, letters wait for approval before joining the public archive. With moderation disabled, text letters can appear immediately. Letters with uploaded photos still go through review.

Each new letter’s private deletion receipt stays in the posting browser. Clearing that browser’s site data also clears the receipt. When writing, use first names and share only photos you have permission to post.

</details>

## 🐈 Credits

The archive pairs cat photos from CATAAS with kitten portraits generated for Unshared feelings / तुम बिन कैसे ?. Fraunces, Mukta Mahee, and Noto Serif Gurmukhi give the letters their type. The idea was inspired by The Unsent Project. [CATAAS](https://cataas.com) · [The Unsent Project](https://theunsentproject.com/)

---

<div align="center">

**Unshared feelings / तुम बिन कैसे ?**

*Made with ♥ by Ranjeet Kumar Pandey*

</div>
