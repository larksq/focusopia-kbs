---
doc_type: short
full_text: sources/1403 - EgoAVU - Egocentric Audio-Visual Understanding.md
---

# 1403. EgoAVU: Egocentric Audio-Visual Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** EgoAVU: Egocentric Audio-Visual Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seth_EgoAVU_Egocentric_Audio-Visual_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seth_EgoAVU_Egocentric_Audio-Visual_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

Understanding egocentric videos plays a vital role for embodied intelligence. Recent multi-modal
large language models (MLLMs) can accept both visual and audio inputs. However, due to the challenge
of obtaining text labels with coherent joint-modality information, whether MLLMs can jointly
understand both modalities in egocentric videos remains under-explored. To address this problem, we
introduce EgoAVU, a scalable data engine to automatically generate egocentric audio-visual
narrations, questions and answers. EgoAVU enriches human narrations with multimodal context and
generates audio-visual narrations through cross-modal correlation modeling. Token-based video
filtering and modular, graph based curation ensure both the data diversity and quality. Leveraging
EgoAVU, we construct EgoAVU-Instruct - a large scale training dataset of 3M samples, and
EgoAVU-Bench - a manually verified evaluation split of 3K samples. EgoAVU-Bench clearly reveals the
limitation of existing MLLMs: they bias heavily towards visual signals, often neglecting audio cues
or failing to correspond audio with the visual source. Finetuning MLLMs on EgoAVU-Instruct
effectively solves this issue, enabling up to 113% performance improvement on EgoAVU-Bench. Such
benefit can also transfer to other benchmarks such as EgoTempo and EgoIllusion, achieving up to 28%
relative performance gain. Project page: https://cs20s030.github.io/EgoAVU/

## Key concepts

- [[concepts/audio-visual-learning|Audio-Visual Learning]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/1403 - EgoAVU - Egocentric Audio-Visual Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Seth, Ashish, Mei, Xinhao, Zhao, Changsheng, Nagaraja, Varun, Chang, Ernie, Meyer, Gregory P., Le Lan, Gael, Xiong, Yunyang, Chandra, Vikas, Shi, Yangyang, Manocha, Dinesh, Cai, Zhipeng

