---
doc_type: short
full_text: sources/1566 - Bridging Facial Understanding and Animation via Language Models.md
---

# 1566. Bridging Facial Understanding and Animation via Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Bridging Facial Understanding and Animation via Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_Bridging_Facial_Understanding_and_Animation_via_Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_Bridging_Facial_Understanding_and_Animation_via_Language_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Text-guided human body animation has advanced rapidly, yet facial animation lags due to the scarcity
of well-annotated, text-paired facial corpora. To close this gap, we leverage foundation generative
models to synthesize a large, balanced corpus of facial behavior. We design prompts suite covering
emotions and head motions, generate about 80 hours of facial videos with multiple generators, and
fit per-frame 3D facial parameters, yielding large-scale (prompt and parameter) pairs for training.
Building on this dataset, we probe language models for bidirectional competence over facial motion
via two complementary tasks: (1) Motion2Language: given a sequence of 3D facial parameters, the
model produces natural-language descriptions capturing content, style, and dynamics; and (2)
Language2Motion: given a prompt, the model synthesizes the corresponding sequence of 3D facial
parameters via quantized motion tokens for downstream animation. Extensive experiments show that in
this setting language models can both interpret and synthesize facial motion with strong
generalization. To best of our knowledge, this is the first work to cast facial-parameter modeling
as a language problem, establishing a unified path for text-conditioned facial animation and motion
understanding.

## Key concepts

- [[concepts/animatable-avatars|Animatable Avatars]]
- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]

## Source note

- [[sources/1566 - Bridging Facial Understanding and Animation via Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Song, Luchuan, Liu, Pinxin, Liu, Haiyang, Jin, Zhenchao, Tang, Yolo Yunlong, Xu, Zichong, Liang, Susan, Bi, Jing, Corso, Jason J, Xu, Chenliang

