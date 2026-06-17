---
doc_type: source
venue: CVPR 2026
paper_index: 3807
---

# 3807. Self-Critical Distillation Network for Video-based Commonsense Captioning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yuan_Self-Critical_Distillation_Network_for_Video-based_Commonsense_Captioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yuan_Self-Critical_Distillation_Network_for_Video-based_Commonsense_Captioning_CVPR_2026_paper.pdf
- Authors: Yuan, Mengqi, Jia, Gengyun, Bao, Bing-Kun
- Local PDF: not downloaded

## Linked summary

- [[summaries/3807 - Self-Critical Distillation Network for Video-based Commonsense Captioning]]

## Concepts

- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/video-generation|Video Generation]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Abstract

Video-based commonsense captioning aims to generate captions for the video content while providing
multiple commonsense about the underlying events. Existing approaches rely on constructing a "video
-> content caption -> commonsense" reasoning chain, which generates visually ungrounded commonsense
and neglects inter-category commonsense correlations. Firstly, the existing reasoning chain induces
the model's excessive reliance on content caption when generating commonsense, resulting in generic
outputs with limited visual relevance. Secondly, the reasoning chain adopts multiple isolated
decoders for commonsense generation, which fails to leverage the correlations between different
categories of commonsense. To address these limitations, we introduce a novel self-critical
distillation network (SCD-Net), which optimizes the reasoning chain by enhancing visual reasoning
and establishing inter-category commonsense correlations. Specifically, on the one hand, we
introduce self-critical learning and design a reward function to allow the model to refine its
output. This mechanism incentivizes the model to maximize the utilization of visual information,
thus improving the model's capacity for visual comprehension. On the other hand, we propose a joint
reasoning distillation framework that fosters mutual inference among diverse commonsense categories.
In this framework, we incorporate the cascaded decoder and knowledge distillation strategy to
facilitate inter-category commonsense knowledge transfer while maintaining the fairness of the
testing. Our experiments on the large-scale Video-to-Commonsense dataset demonstrate that our
approach performs favorably against state-of-the-art methods. The code will be released soon.

