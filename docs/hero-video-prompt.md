# Home hero video: "Factory to your door, in one shot"

An 8-second loop for the home page hero, in the same clay-model style as the current 3D hero image. A product leaves a Chinese factory line, gets boxed and inspected, and is loaded into a container. The container then rides away on a ship toward the right edge of the frame. The left side stays calm and empty because the headline sits there.

Make it in **Google Flow → Frames to video** (Veo). Generate the two frames below as images first, then give Flow both frames with the video prompt.

## Specs

- **Size:** 16:9, 1920 × 1080 (the site crops it to the right of the headline on desktop and to a band on phones)
- **Length:** 8 seconds, no sound needed (it plays muted)
- **Safe area:** keep every object in the **right 55%** of the frame. The left 45% must stay as a flat bone-coloured surface (#e2dccf) with no objects.
- **Palette** (same as the site): signal red #dc1928, maroon #952625, mustard #e0a912, slate blue #4a6f84, bone #e2dccf, kraft brown cartons
- **Export:** `home-hero.mp4` (H.264, under 6 MB) plus the first frame as `home-hero-poster.jpg`. Send both and I'll put them on the site.

---

## 1. First frame prompt (image)

```
Wide 3D render in soft matte clay style, like a tidy architectural model on a flat bone-coloured surface (#e2dccf). In the right half of the frame, a miniature Chinese factory scene: a short conveyor belt carrying three white electric kettles toward a packing table, a kraft cardboard carton open on the table, a small inspector figure in a mustard (#e0a912) vest holding a clipboard beside it, and a slate blue (#4a6f84) shipping container standing open with its doors facing the camera, half filled with neat kraft cartons. A tiny red (#dc1928) gantry crane stands behind the container. Low three-quarter isometric camera from the right, long soft shadows from a single low sun on the right. The left 45% of the frame is completely empty flat bone surface. Flat solid colours only, crisp edges, orthographic feel, no gradients in the background, no glow, no bloom, no fog, no depth-of-field blur. Editorial, calm, premium, 8k.
no text, no logos, no brand names, no watermarks, no readable labels
```

## 2. Last frame prompt (image)

```
Same scene, same camera, same lighting and same clay style as the first frame, on the same flat bone-coloured surface (#e2dccf). The factory table and conveyor are now empty and tidy. The slate blue (#4a6f84) container doors are closed and the container sits on the deck of a small red (#dc1928) and maroon (#952625) container ship, stacked with three other containers in mustard (#e0a912), red and slate blue. The ship floats on a strip of calm stylised clay sea that runs along the bottom right edge, and it has moved to the far right of the frame as if leaving. The red gantry crane's arm has swung back. The small inspector figure stands at the edge of the quay, facing the ship. The left 45% of the frame is completely empty flat bone surface. Flat solid colours only, crisp edges, no gradients in the background, no glow, no bloom, no fog, no depth-of-field blur. 8k.
no text, no logos, no brand names, no watermarks, no readable labels
```

## 3. Video prompt (Flow, frames to video)

Put the first frame as **Start**, the last frame as **End**, and use this prompt:

```
Stop-motion style clay animation, smooth and satisfying, camera locked off with only a very slow push in. The kettles glide along the conveyor; one kettle drops neatly into the open carton, the carton flaps fold shut by themselves and a mustard tape strip seals it. The inspector figure ticks the clipboard. The carton slides into the container, the container doors swing closed, and the red gantry crane lifts the container in a smooth arc onto the deck of a small container ship that has slid in from the right on a strip of clay sea. The ship eases away to the far right edge with a gentle bob. Calm, precise, premium motion with soft ease-in and ease-out on every move. All movement stays in the right half of the frame; the left side stays empty, still and evenly lit. No camera shake, no cuts, no people other than the small clay inspector, no text, no logos, no flicker, no colour shifts.
```

## Make it loop (optional)

The site loops the video, so a clean loop looks best:

1. Generate a second short clip in Flow with **Start = the last frame** and **End = the first frame**, using this prompt:
   ```
   Same clay scene, camera locked off. The ship sails out of frame to the right, the crane swings back, a new open container slides into place on the quay and three new kettles appear on the conveyor. Smooth, calm, no cuts.
   ```
2. Join the two clips in Flow's scene builder (or any editor) so the video ends exactly where it began.

## Tips

- If Veo moves objects into the left side, add `everything stays in the right half of the frame` at the start of the video prompt and try again.
- If the colours drift, regenerate the frames with the hex colours exactly as written. Veo follows the frames more closely than the text.
- Keep the loop under 6 MB. Most tools can export at 1080p with a bitrate around 4 to 5 Mbps.
