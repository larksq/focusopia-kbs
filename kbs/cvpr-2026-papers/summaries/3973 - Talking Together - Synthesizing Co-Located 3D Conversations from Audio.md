---
doc_type: short
full_text: sources/3973 - Talking Together - Synthesizing Co-Located 3D Conversations from Audio.md
---

# 3973. Talking Together: Synthesizing Co-Located 3D Conversations from Audio

**Source type:** CVPR 2026 accepted paper
**Paper title:** Talking Together: Synthesizing Co-Located 3D Conversations from Audio
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shan_Talking_Together_Synthesizing_Co-Located_3D_Conversations_from_Audio_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shan_Talking_Together_Synthesizing_Co-Located_3D_Conversations_from_Audio_CVPR_2026_paper.pdf

## Abstract-backed summary

We tackle the challenging task of generating complete 3D facial animations for two interacting,
co-located participants from a mixed audio stream. While existing methods often produce disembodied
"talking heads" akin to a video conference call, our work is the first to explicitly model the
dynamic 3D spatial relationship--including relative position, orientation, and mutual gaze--that is
crucial for realistic in-person dialogues. Our system synthesizes the full performance of both
individuals, including precise lip-sync, and uniquely allows their relative head poses to be
controlled via textual descriptions. To achieve this, we propose a dual-stream architecture where
each stream is responsible for one participant's output. We employ speaker's role embeddings and
inter-speaker cross-attention mechanisms are designed to disentangle the mixed audio and model the
interaction. Furthermore, we introduce a novel eye gaze loss to promote natural, mutual eye contact.
To power our data-hungry approach, we introduce a novel pipeline to curate a large-scale
conversational dataset consisting of over 2 million dyadic pairs from in-the-wild videos. Our method
generates fluid, controllable, and spatially aware dyadic animations suitable for immersive
applications in VR and telepresence, significantly outperforming existing baselines in perceived
realism and interaction coherence.

## Key concepts

- [[concepts/talking-head-synthesis|Talking Head Synthesis]]

## Source note

- [[sources/3973 - Talking Together - Synthesizing Co-Located 3D Conversations from Audio]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shan, Mengyi, Chang, Shouchieh, Bai, Ziqian, Liu, Shichen, Zhang, Yinda, Song, Luchuan, Pandey, Rohit, Fanello, Sean, Huang, Zeng

