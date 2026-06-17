---
doc_type: short
full_text: sources/1365 - Avatar Forcing - Real-Time Interactive Head Avatar Generation for Natural Conversation.md
---

# 1365. Avatar Forcing: Real-Time Interactive Head Avatar Generation for Natural Conversation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Avatar Forcing: Real-Time Interactive Head Avatar Generation for Natural Conversation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ki_Avatar_Forcing_Real-Time_Interactive_Head_Avatar_Generation_for_Natural_Conversation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ki_Avatar_Forcing_Real-Time_Interactive_Head_Avatar_Generation_for_Natural_Conversation_CVPR_2026_paper.pdf

## Abstract-backed summary

Talking head generation creates lifelike avatars from static portraits for virtual communication and
content creation. However, current models do not yet convey the feeling of truly interactive
communication, often generating one-way responses that lack emotional engagement. We identify two
key challenges toward truly interactive avatars: generating motion in real-time under causal
constraints and learning expressive, vibrant reactions without additional labeled data. To address
these challenges, we propose Avatar Forcing, a new framework for interactive head avatar generation
that models real-time user-avatar interactions through diffusion forcing. This design allows the
avatar to process real-time multimodal inputs, including the user's audio and motion, with low
latency for instant reactions to both verbal and non-verbal cues such as speech, nods, and laughter.
Furthermore, we introduce a direct preference optimization method that leverages synthetic losing
samples constructed by dropping user conditions, enabling label-free learning of expressive
interaction. Experimental results demonstrate that our framework enables real-time interaction with
low latency (about 500ms), achieving 6.8x speedup compared to the baseline, and produces reactive
and expressive avatar motion, which is preferred over 80% against the baseline.

## Key concepts

- [[concepts/3d-avatar-reconstruction|3D Avatar Reconstruction]]
- [[concepts/avatar-generation|Avatar Generation]]
- [[concepts/preference-optimization|Preference Optimization]]
- [[concepts/talking-head-generation|Talking Head Generation]]

## Source note

- [[sources/1365 - Avatar Forcing - Real-Time Interactive Head Avatar Generation for Natural Conversation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ki, Taekyung, Jang, Sangwon, Jo, Jaehyeong, Yoon, Jaehong, Hwang, Sung Ju

