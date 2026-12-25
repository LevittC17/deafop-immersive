# UI registry

This registry names the frontend components to build and the intended responsibility of each. It is a planning list, not a claim that the components already exist.

| Component | Version | Responsibility | Status |
| --- | --- | --- | --- |
| `BrandLogo` | Shared | Show the transparent DEAFOP logo; maintain aspect ratio and useful alt text. | Implemented |
| `SiteHeader` | Shared | Adaptive 3-state header (transparent hero → frosted cinema glass → frosted warm ivory on light sections); logo on left, navigation, course search, and learner entry action on right. | Implemented |
| `AuthActions` | Shared | One Start learning action with a sign-in/create-account switch; no auth backend in current frontend scope. | Implemented as preview |
| `OrientationHero` | V1 | Introduce Shule and embed the supplied YouTube orientation directly with native player controls. | Implemented; accessibility transcript/KSL review remains open |
| `ImmersiveHero` | V2 | Photoreal full-screen entry and course scene story with alternating left/right text panels, directional scrims, and pathway invitation. | Implemented |
| `WorldScene` | V2 | Fixed 2D `<canvas>` WebP frame-sequence cinema stage; owns progressive frame loading, Lenis + ScrollTrigger scrubbing, intentional scene transitions (including circular ball-iris wipe), chapter rail, and reduced-motion static fallback. | Implemented |
| `PathwayExplorer` | Shared | Present the three learner pathways with clear actions. | Not started |
| `PathwayCard` | Shared | Summarize one pathway and open its course listing. | Not started |
| `CourseCatalogue` | Shared | List every verified course in a pathway with useful filters or grouping if needed. | Not started |
| `CourseCard` | Shared | Show course title, outcomes, duration, formats, assessment, and certificate info. | Not started |
| `CourseDetail` | Shared | Explain course requirements and start/continue action. | Not started |
| `LearnerProfileForm` | Shared | Collect requested profile fields with accessible labels and consent copy. | Not started |
| `AssessmentFlow` | Shared | Present pathway guidance and course-level diagnostic states in accessible formats. | Not started |
| `LessonPlayer` | Shared | Show lesson video/content, KSL/captions/transcript, and module navigation. | Not started |
| `ModuleAssessment` | Shared | Provide module check and readable feedback/retry route. | Not started |
| `LearningProgress` | Shared | Show completion and next recommended action. | Not started |
| `CertificateView` | Shared | Show certificate-ready/completed state and download/print affordance. | Not started |
| `ResumeBuilder` | Shared | Preview and export a learner CV from completed skills when service data exists. | Not started |
| `DonorRecognition` | Shared | Display verified donor/partner names and official DEAFOP-sourced logo files. | Implemented |
| `AccessibilityControls` | Shared | Offer captions/KSL/transcript access and reduced-motion controls where relevant. | Not started |
| `AnalyticsEvents` | Shared | Define consent-aware frontend events for video, pathway, course, and learner-flow interactions. | Not started; service/consent decision required |
