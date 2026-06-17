---
doc_type: short
full_text: sources/1545 - StaMo - Unsupervised Learning of Generalizable Robot Motion from Compact State Representation.md
---

# 1545. StaMo: Unsupervised Learning of Generalizable Robot Motion from Compact State Representation

**Source type:** CVPR 2026 accepted paper
**Paper title:** StaMo: Unsupervised Learning of Generalizable Robot Motion from Compact State Representation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_StaMo_Unsupervised_Learning_of_Generalizable_Robot_Motion_from_Compact_State_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_StaMo_Unsupervised_Learning_of_Generalizable_Robot_Motion_from_Compact_State_CVPR_2026_paper.pdf

## Abstract-backed summary

A fundamental challenge in embodied intelligence is developing expressive and compact state
representations for efficient world modeling and decision making. However, existing methods often
fail to achieve this balance, yielding representations that are either overly redundant or lacking
in task-critical information. We propose an unsupervised approach that learns a highly compressed
two-token state representation using a lightweight encoder and a pre-trained Diffusion Transformer
(DiT) decoder, capitalizing on its strong generative prior. Our representation is efficient,
interpretable, and integrates seamlessly into existing VLA-based models, improving performance by
11.6% on LIBERO and 31% in real-world task success with minimal inference overhead. More
importantly, we find that the difference between these tokens, obtained via latent interpolation,
naturally serves as a highly effective latent action, which can be further decoded into executable
robot actions. This emergent capability reveals that our representation captures structured dynamics
without explicit supervision. We name our method StaMo for its ability to learn generalizable
robotic Motion from compact State representation, which is encoded from static images, challenging
the prevalent dependence to learning latent action on complex architectures and video data. The
resulting latent actions also enhance policy co-training, outperforming prior methods by 10.4% with
improved interpretability. Moreover, our approach scales effectively across diverse data sources,
including real-world robot data, simulation, and human egocentric video.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/human-motion-synthesis|Human Motion Synthesis]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/1545 - StaMo - Unsupervised Learning of Generalizable Robot Motion from Compact State Representation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Mingyu, Shu, Jiuhe, Chen, Hui, Li, Zeju, Zhao, Canyu, Yang, Jiange, Gao, Shenyuan, Chen, Hao, Shen, Chunhua

