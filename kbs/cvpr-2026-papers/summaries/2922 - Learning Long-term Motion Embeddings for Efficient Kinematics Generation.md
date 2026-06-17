---
doc_type: short
full_text: sources/2922 - Learning Long-term Motion Embeddings for Efficient Kinematics Generation.md
---

# 2922. Learning Long-term Motion Embeddings for Efficient Kinematics Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Learning Long-term Motion Embeddings for Efficient Kinematics Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Stracke_Learning_Long-term_Motion_Embeddings_for_Efficient_Kinematics_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Stracke_Learning_Long-term_Motion_Embeddings_for_Efficient_Kinematics_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding and predicting motion is a fundamental component of visual intelligence. Although
modern video models exhibit strong comprehension of scene dynamics, exploring multiple possible
futures through full video synthesis remains prohibitively inefficient. We model scene dynamics
orders of magnitude more efficiently by directly operating on a long-term motion embedding that is
learned from large-scale trajectories obtained from tracker models.This enables efficient generation
of long, realistic motions that fulfill goals specified via text prompts or spatial pokes. To
achieve this, we first learn a highly compressed motion embedding with a temporal compression factor
of 64x. In this space, we train a conditional flow-matching model to generate motion latents
conditioned on task descriptions. The resulting motion distributions outperform those of both
state-of-the-art video models and specialized task-specific approaches.

## Key concepts

- [[concepts/flow-matching|Flow Matching]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2922 - Learning Long-term Motion Embeddings for Efficient Kinematics Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Stracke, Nick, Bauer, Kolja, Baumann, Stefan Andreas, Bautista, Miguel Ángel, Susskind, Josh, Ommer, Björn

