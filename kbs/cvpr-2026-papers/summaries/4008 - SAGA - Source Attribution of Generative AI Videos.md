---
doc_type: short
full_text: sources/4008 - SAGA - Source Attribution of Generative AI Videos.md
---

# 4008. SAGA: Source Attribution of Generative AI Videos

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAGA: Source Attribution of Generative AI Videos
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kundu_SAGA_Source_Attribution_of_Generative_AI_Videos_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kundu_SAGA_Source_Attribution_of_Generative_AI_Videos_CVPR_2026_paper.pdf

## Abstract-backed summary

The proliferation of generative AI has led to hyper-realistic synthetic videos, escalating misuse
risks and outstripping binary real/fake detectors. We introduce \texttt SAGA (\underline S ource
\underline A ttribution of \underline G enerative \underline A I videos), the first comprehensive
framework to address the urgent need for AI-generated video source attribution at a large scale.
Unlike traditional detection, \texttt SAGA identifies the specific generative model used. It
uniquely provides multi-granular attribution across five levels: authenticity, generation task
(e.g., T2V/I2V), model version, development team, and the precise generator, offering far richer
forensic insights. Our novel video transformer architecture, leveraging features from a robust
vision foundation model, effectively captures spatio-temporal artifacts. Critically, we introduce a
data-efficient pretrain-and-attribute strategy, enabling \texttt SAGA to achieve state-of-the-art
attribution using only 0.5% of source-labeled data per class, matching fully supervised performance.
Furthermore, we propose Temporal Attention Signatures (\texttt T-Sig ), a novel interpretability
method that visualizes learned temporal differences, offering the first explanation for why
different video generators are distinguishable. Extensive experiments on public datasets, including
cross-domain scenarios, demonstrate that \texttt SAGA sets a new benchmark for synthetic video
provenance, providing crucial, interpretable insights for forensic and regulatory applications.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/synthetic-media-detection|Synthetic Media Detection]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/4008 - SAGA - Source Attribution of Generative AI Videos]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kundu, Rohit, Mohanty, Vishal, Xiong, Hao, Jia, Shan, Balachandran, Athula, Roy-Chowdhury, Amit K.

