---
doc_type: short
full_text: sources/2502 - SyncDreamer - Controllable and Expressive Avatar Generation Beyond the Talking Head.md
---

# 2502. SyncDreamer: Controllable and Expressive Avatar Generation Beyond the Talking Head

**Source type:** CVPR 2026 accepted paper
**Paper title:** SyncDreamer: Controllable and Expressive Avatar Generation Beyond the Talking Head
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nazarieh_SyncDreamer_Controllable_and_Expressive_Avatar_Generation_Beyond_the_Talking_Head_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nazarieh_SyncDreamer_Controllable_and_Expressive_Avatar_Generation_Beyond_the_Talking_Head_CVPR_2026_paper.pdf

## Abstract-backed summary

Generating realistic and expressive audio-driven talking avatars remains a central challenge in
digital human synthesis. Existing methods often depend on intermediate representations such as pose
estimations for natural body motion, which restricts flexibility and adds visual distortions.
Moreover, most audio-driven approaches rely on discrete emotion classifiers or text labels to
regulate facial expression, reducing complex affective dynamics to coarse categories such as happy,
sad, or angry. Such categorical supervision fails to capture the continuous and fine-grained speech
dynamics (rhythm, energy, intensity) resulting in limited synchronization and emotionally shallow
motion. To overcome these limitations, we present SyncDreamer, a unified Diffusion Transformer
framework that generates identity-preserving and emotionally expressive talking avatars from only a
single image, speech audio, and text prompt.We propose a visual adapter with Attention Localization
Loss to maintain identity fidelity, further incorporating an audio dynamics encoder for rhythm- and
emotion-aware motion, and an RL-based Cross-Modal Prompt Enhancer grounding textual cues in visual
context for fine-grained motion control. Extensive experiments on portrait and full-body benchmarks
demonstrate state-of-the-art performance in realism, synchronization accuracy, and semantic
controllability, establishing a scalable foundation for expressive digital avatars in interactive
and creative applications.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/talking-face-generation|Talking Face Generation]]
- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/2502 - SyncDreamer - Controllable and Expressive Avatar Generation Beyond the Talking Head]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nazarieh, Fatemeh, Feng, Zhenhua, Kanojia, Diptesh, Kittler, Josef, Awais, Muhammad

