# IMAGE PROMPTS — The Aesthetics Blueprint

Replace each placeholder below with the generated image and drop it into `/public/images/`.
Then update the relevant component to use `<Image src="/images/[name]" ... />` instead of the SVG placeholder.

---

## 1. Orange Guy — Idle / Hero Pose

**FILE NAME:** `og-idle.png`
**USED IN:** `components/HeroSection.tsx` — hero right column

**PROMPT:**
"A clean, minimal, flat vector illustration of a round-headed cartoon fitness mascot called Orange Guy. He is standing in a relaxed idle pose with a slight smile, arms slightly away from his sides, one foot slightly in front of the other. His skin and body are fully orange (#F07D2B). Large round head, simple black dot eyes with white shine, big curved smile. Wearing small dark sneakers. Slight shadow under feet. White background, transparent PNG. No outlines, smooth shapes, bold cartoon fitness aesthetic."

---

## 2. Orange Guy — Pushing the Slider

**FILE NAME:** `og-pushing.png`
**USED IN:** `components/TransformationSlider.tsx` — slider handle

**PROMPT:**
"A clean, minimal, flat vector cartoon of Orange Guy leaning forward and pushing with both arms extended forward, straining face with determined expression. Same orange character design — round orange head, orange body, dark sneakers. Viewed from a 3/4 angle showing the push. White/transparent background. Bold, simple, fitness cartoon aesthetic."

---

## 3. Orange Guy — Pointing Right

**FILE NAME:** `og-pointing-right.png`
**USED IN:** `components/Benefits.tsx` — left column decoration

**PROMPT:**
"Flat vector cartoon illustration of Orange Guy pointing enthusiastically to the right with his right index finger extended. Left arm at his side. Happy expression, big smile. Round orange head, orange body, dark sneakers. Dynamic stance, slight lean toward pointing direction. White/transparent background. Clean minimal bold cartoon style."

---

## 4. Orange Guy — Bodyweight / Calisthenics Pose

**FILE NAME:** `og-bodyweight.png`
**USED IN:** `components/ProductSelector.tsx` — Bodyweight Mastery card

**PROMPT:**
"Flat vector cartoon of Orange Guy doing a perfect bodyweight squat / calisthenics stance. Feet shoulder-width apart, arms extended forward for balance, slight squat position. Focused expression. Orange body, dark sneakers. White/transparent background. Clean, minimal, bold fitness cartoon."

---

## 5. Orange Guy — Flexing / Gym Pose

**FILE NAME:** `og-flexing.png`
**USED IN:** `components/ProductSelector.tsx` — Gym Domination card

**PROMPT:**
"Flat vector cartoon of Orange Guy in a classic bodybuilder side-chest pose or double bicep flex. One arm raised in bicep flex, confident grin showing teeth. Orange body, dark sneakers. Optional tiny cartoon dumbbell held in hand. White/transparent background. Bold, minimal, cartoon fitness aesthetic."

---

## 6. Orange Guy — Arms Up / Victory

**FILE NAME:** `og-victory.png`
**USED IN:** `app/bodyweight-mastery/page.tsx` and `app/why-buy/page.tsx` — bottom CTA

**PROMPT:**
"Flat vector cartoon of Orange Guy with both arms raised above his head in a victory/celebration pose. Big smile, eyes slightly closed in joy. Orange body, dark sneakers. White/transparent background. Bold, fun, minimal cartoon fitness style."

---

## 7. Before Physique Silhouette

**FILE NAME:** `silhouette-before.png`
**USED IN:** `components/TransformationSlider.tsx` — left (before) side

**PROMPT:**
"A simple, clean flat vector silhouette of an average male human body from the front. Standing relaxed, arms slightly away from sides. No details — a solid grey (#888888) filled shape only. Average proportions: regular shoulder width, no visible muscle definition. Transparent background, approximately 300×500px."

---

## 8. After Physique Silhouette

**FILE NAME:** `silhouette-after.png`
**USED IN:** `components/TransformationSlider.tsx` — right (after) side

**PROMPT:**
"A simple, clean flat vector silhouette of an aesthetic male physique from the front. Broad shoulders, narrow waist, visible V-taper proportions, slightly larger arms. A solid orange (#F07D2B) filled shape only — no face details or clothing. Transparent background, approximately 300×500px. Conveys visible fitness and muscle without being cartoonish."

---

## 9. Protein Shaker Icon

**FILE NAME:** `protein-shaker.png`
**USED IN:** `components/Benefits.tsx` — interactive shaker element

**PROMPT:**
"A clean, minimal flat vector illustration of a gym protein shaker bottle. Orange-accented design (#F07D2B), dark grey body with the text 'OG' on the front in orange. Lid on top. Slight perspective view (3/4 angle). No complex shading — flat bold shapes. Transparent background. Fitness brand icon style."

---

## 10. Dumbbell Icon

**FILE NAME:** `dumbbell-icon.png`
**USED IN:** `components/HeroSection.tsx` — floating decoration around hero

**PROMPT:**
"A clean, bold, minimal flat vector dumbbell icon. Orange (#F07D2B) color. Classic dumbbell shape with rounded weight plates on each end and a short handle. Slight 3/4 view or straight side-on. No gradients — flat filled shapes. Transparent background. Bold fitness icon aesthetic."

---

## 11. Background Texture / Pattern

**FILE NAME:** `og-pattern.png`
**USED IN:** Various section backgrounds as subtle watermark / repeat pattern

**PROMPT:**
"A minimal, subtle repeating pattern tile featuring tiny Orange Guy silhouettes (just the orange head/body shape) scattered at random angles. Very low opacity shapes — meant as a subtle background texture. Orange on near-black background. Approximately 400×400px tile that tiles seamlessly."

---

## HOW TO USE IMAGES

Once generated, place each PNG in `/public/images/` and replace the SVG placeholder in the relevant component:

```tsx
// Example: replacing SVG placeholder in HeroSection.tsx
import Image from 'next/image'

// Replace the <OrangeGuyCharacter pose="idle" size={280} /> with:
<Image
  src="/images/og-idle.png"
  alt="Orange Guy"
  width={280}
  height={420}
  priority
  className="drop-shadow-2xl"
/>
```

The OrangeGuyCharacter SVG component will auto-scale and animate.
Once you have real images, the SVG can be removed or kept as a fallback.
