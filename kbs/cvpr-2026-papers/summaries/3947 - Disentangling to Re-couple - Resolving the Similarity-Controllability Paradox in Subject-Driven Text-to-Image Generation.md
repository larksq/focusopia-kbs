---
doc_type: short
full_text: sources/3947 - Disentangling to Re-couple - Resolving the Similarity-Controllability Paradox in Subject-Driven Text-to-Image Generation.md
---

# 3947. Disentangling to Re-couple: Resolving the Similarity-Controllability Paradox in Subject-Driven Text-to-Image Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Disentangling to Re-couple: Resolving the Similarity-Controllability Paradox in Subject-Driven Text-to-Image Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_Disentangling_to_Re-couple_Resolving_the_Similarity-Controllability_Paradox_in_Subject-Driven_Text-to-Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Disentangling_to_Re-couple_Resolving_the_Similarity-Controllability_Paradox_in_Subject-Driven_Text-to-Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Subject-Driven Text-to-Image (T2I) Generation aims to preserve a subject's identity while editing
its context based on a text prompt. A core challenge in this task is the "similarity-controllability
paradox", where enhancing textual control often degrades the subject's fidelity, and vice-versa. We
argue this paradox stems from the ambiguous role of text prompts, which are often tasked with
describing both the subject and the desired modifications, leading to conflicting signals for the
model. To resolve this, we propose DisCo, a novel framework that first Disentangles and then
re-Couples visual and textual information. First, our textual-visual decoupling module isolates the
sources of information: subject identity is extracted exclusively from the reference image with the
entity word of the subject, while the text prompt is simplified to contain only the modification
command, where the subject refers to general pronouns, eliminating descriptive ambiguity. However,
this strict separation can lead to unnatural compositions between the subject and its contexts. We
address this by designing a dedicated reward signal and using reinforcement learning to seamlessly
recouple the visually-defined subject and the textually-generated context. Our approach effectively
resolves the paradox, enabling simultaneous high-fidelity subject preservation and precise textual
control. Extensive experiments demonstrate that our method achieves state-of-the-art performance,
producing highly realistic and coherent images.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/image-editing|Image Editing]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/3947 - Disentangling to Re-couple - Resolving the Similarity-Controllability Paradox in Subject-Driven Text-to-Image Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Shuang, Deng, Chao, Chen, Hang, Liu, Liqun, Hu, Zhenyu, Cao, Te, Xue, Mengge, Chen, Yuan, Shu, Peng, Yu, Huan, Jiang, Jie

