# DEAFOP Shule project overview

## Purpose

Create an entertaining, accessible frontend for the DEAFOP learning platform. Learners should be able to discover a pathway, understand what a course offers, and move into learning without needing audio or relying on dense text.

## Audience

- Deaf learners who use Kenyan Sign Language (KSL), captions, written English, or a combination.
- Hearing learners using the same learning platform.
- Educators and partners who need to understand and share the learning offer.

Learner type is selected by the learner. Do not infer deafness, hearing status, gender, or ability from behavior or device data.

## Learner journey

1. Arrive at Shule and get an optional orientation to the platform.
2. Create or access a learner profile with name, phone or email, gender, and learner type (Deaf or hearing).
3. Choose from life skills and career readiness; vocational and emerging skills; or entrepreneurship and income readiness.
4. Open a pathway to browse its courses and relevant course details.
5. Complete a course-level pre-assessment, learn through accessible modules, and complete module assessments.
6. Complete the course, receive a certificate, and build a CV/resume from completed learning.

Use a short pathway self-check to guide learners to a starting point and a course-level diagnostic to understand prior knowledge. A failed diagnostic should offer support or a review route, not silently lock a learner out.

## Scope

This repository is for the Immersive Shule LMS frontend. The DEAFOP market-facing website is a related frontend workstream; it should share brand and accessibility principles, but its repository and deployment boundaries are not defined here. The mobile app is deferred and should follow the LMS design later.

The current implementation phase is frontend only. Authentication, persistent learner data, assessments, certificates, resume generation, analytics storage, and LMS/app synchronization need backend services or integrations and are not implied by a visual prototype.

## Visual direction

This repository delivers the immersive light-mode concept:

A photorealistic cinematic learning world with a warm ivory palette, camera-traversed course scenes, and alternating pathway story panels.

Course navigation, reading, captions, and controls remain accessible. Entertainment should draw learners in without obscuring the learning task.

## Known source material

- The repository is a standalone React, TypeScript, and Vite application.
- The separate Classic LMS repository embeds the user-provided YouTube orientation video directly (`MGGGcwrP0a4`, starting at 0:14). This immersive repository uses photoreal scene images and Three.js camera movement; the Flow clip is optional and is not required.
- The only logo source currently provided is a 278 × 228 screenshot. `public/assets/deafop-logo-transparent.png` and `public/assets/deafop-mark-transparent.png` are pixel extractions of the visible artwork with the white backing made transparent; they are limited by screenshot resolution and are not newly drawn SVGs.
- Photoreal course scene plates are stored in `public/assets/world/` and loaded as Three.js textures.

## Working principles

- Deaf-first accessibility and learner dignity.
- Light themes, strong contrast, clear hierarchy, and readable controls.
- Progressive enhancement: static content and a poster still work if WebGL or video is unavailable.
- Do not invent course content, partner acknowledgements, outcomes, or donor marks.
