---
doc_type: short
full_text: sources/2722 - SynMotion - Semantic-Visual Adaptation for Motion Customized Video Generation.md
---

# 2722. SynMotion: Semantic-Visual Adaptation for Motion Customized Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** SynMotion: Semantic-Visual Adaptation for Motion Customized Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_SynMotion_Semantic-Visual_Adaptation_for_Motion_Customized_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_SynMotion_Semantic-Visual_Adaptation_for_Motion_Customized_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion-based video motion customization facilitates the acquisition of human motion
representations from a few video samples, while achieving arbitrary subjects transfer through
precise textual conditioning. Existing approaches often rely on semantic-level alignment, expecting
the model to learn new motion concepts and combine them with other entities (e.g., cats or dogs) to
produce visually appealing results. However, video data involve complex spatio-temporal patterns,
and focusing solely on semantics cause the model to overlook the visual complexity of motion.
Conversely, tuning only the visual representation leads to semantic confusion in representing the
intended action. To address these limitations, we propose SynMotion, a new motion-customized video
generation model that jointly leverages semantic guidance and visual adaptation. At the semantic
level, we introduce the dual-embedding semantic comprehension mechanism which disentangles subject
and motion representations, allowing the model to learn customized motion features while preserving
its generative capabilities for diverse subjects. At the visual level, we integrate
parameter-efficient motion adapters into a pre-trained video generation model to enhance motion
fidelity and temporal coherence. Furthermore, we introduce a new embedding-specific training
strategy which alternately optimizes subject and motion embeddings, supported by the manually
constructed Subject Prior Video (SPV) training dataset. This strategy promotes motion specificity
while preserving generalization across diverse subjects. Lastly, we introduce MotionBench, a newly
curated benchmark with diverse motion patterns. Experimental results across both T2V and I2V
settings demonstrate that SynMotion outperforms existing baselines.

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/text-to-video-generation|Text-to-Video Generation]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/2722 - SynMotion - Semantic-Visual Adaptation for Motion Customized Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Shuai, Gong, Biao, Wei, Yujie, Zhang, Shiwei, Liu, Zhuoxin, Ma, Ke, Wang, Yan, Zheng, Kecheng, Zhu, Xing, Shen, Yujun, Zhao, Hengshuang

