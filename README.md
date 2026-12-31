# Reaction Garden

Class 12 organic chemistry named reactions for CBSE, NEET and JEE revision.

**Live site:** https://digital-builds-in.github.io/Reaction-Garden/

![Reaction Garden home screen](screenshot.png)

## What's inside

- 30 named reactions grouped by topic, with search
- Step by step explanations and mechanisms
- Single questions, a mixed quiz and exam practice
- Progress tracking saved in your browser, with no accounts or trackers

> Exam preparation material, not a lab manual.

## Accuracy, privacy and limitations

- The reactions are written for Class 12 revision. They are not yet referenced line by line, so check exam-critical points against your NCERT textbook.
- Progress is stored only in your browser. Nothing is sent anywhere.

## Run locally

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>. No build step.

## Tests

```bash
node --test tests/*.test.mjs
```

## Licence

Licensed under the [MIT License](LICENSE).
