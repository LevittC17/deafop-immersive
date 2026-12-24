# Flow scene brief: curiosity → connection → choice

## Story

A learner arrives at a welcoming learning world, meets peers, glimpses several ways to grow, and joins in. The emotional movement is curiosity → connection → choice → confidence. Show Deaf and hearing learners sharing the same space and communicating with each other. Do not frame Deafness as a problem to solve or use pity, rescue, or “inspiration” tropes.

## Reference frames

- [Opening frame: arriving at the learning campus](01-arrival-start-frame.png)
- [Ending frame: joining peers inside the pavilion](02-connection-end-frame.png)

In Google Flow, choose **Frames** and upload the first image as the start frame and the second as the end frame. Select a 16:9 landscape output and the longest supported duration that produces a clip of at least 15 seconds. If the selected model cannot make 15 seconds in one generation, use Flow’s Extend/Scenebuilder tools to make the final clip at least 15 seconds.

## Copy-ready prompt

Create a 15-second-or-longer photorealistic cinematic landing-page film for an accessible learning platform in Kenya. Use the supplied start and end frames to preserve the same lead learner, teal backpack, clothing, early-morning light, architecture, and location. Make one smooth, continuous camera move: begin behind the learner on the stone path, slowly dolly toward the open pavilion, then gently arc into a medium-wide view as the learner is welcomed by two peers. The learner and a peer exchange a natural greeting using Kenyan Sign Language; keep faces and hands visible and anatomically believable. As the camera approaches, let the background reveal three real, open learning spaces: a collaborative life-skills activity, a practical maker/workshop area, and a small enterprise planning table. Make these feel like parts of one lively campus, never separate panels or portals. End on the supplied frame’s sense of welcome and belonging, with the learner now part of the group.

Visual treatment: natural documentary realism, warm but restrained sunrise light, true-to-life Kenyan highlands and contemporary campus details, light sky and green landscape, human-scale camera movement, calm cinematic depth of field. The result should feel optimistic, social, playful, and credible, like the opening of a learner’s adventure.

Do not add titles, captions, signs, readable text, logos, watermarks, neon effects, magical portals, dramatic lens flares, sudden cuts, fast camera motion, or extra foreground characters. No spoken dialogue or music. Keep the final frame clean enough for website UI to sit over it.

## Implementation note

Use this as a muted, decorative hero film with a poster fallback and visible pause control. Keep the existing 20-minute orientation video as a separate, user-started player with captions and transcript. The Flow clip is a video plate, not a 3D model; Three.js can add a lightweight camera/parallax scene around it while React keeps pathway/course UI semantic and accessible.
