---
doc_type: source
venue: CVPR 2026
paper_index: 1748
---

# 1748. BlackMirror: Black-Box Backdoor Detection for Text-to-Image Models via Instruction-Response Deviation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_BlackMirror_Black-Box_Backdoor_Detection_for_Text-to-Image_Models_via_Instruction-Response_Deviation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_BlackMirror_Black-Box_Backdoor_Detection_for_Text-to-Image_Models_via_Instruction-Response_Deviation_CVPR_2026_paper.pdf
- Authors: Li, Feiran, Xu, Qianqian, Bao, Shilong, Yang, Zhiyong, Zhao, Xilin, Cao, Xiaochun, Huang, Qingming
- Local PDF: not downloaded

## Linked summary

- [[summaries/1748 - BlackMirror - Black-Box Backdoor Detection for Text-to-Image Models via Instruction-Response Deviation]]

## Concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/backdoor-attacks|Backdoor Attacks]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

This paper investigates the challenging task of detecting backdoored text-to-image models under
black-box settings and introduces a novel detection framework BlackMirror. Existing approaches
typically rely on analyzing image-level similarity, under the assumption that backdoor-triggered
generations exhibit strong consistency across samples. However, they struggle to generalize to
recently emerging backdoor attacks, where backdoored generations can appear visually diverse.
BlackMirror is motivated by an observation: across backdoor attacks, only partial semantic patterns
within the generated image are steadily manipulated, while the rest of the content remains diverse
or benign. Accordingly, BlackMirror consists of two components: MirrorMatch, which aligns visual
patterns with the corresponding instructions to detect semantic deviations; and MirrorVerify, which
evaluates the stability of these deviations across varied prompts to distinguish true backdoor
behavior from benign responses. BlackMirror is a general, training-free framework that can be
deployed as a plug-and-play module in Model-as-a-Service (MaaS) applications. Comprehensive
experiments demonstrate that BlackMirror achieves accurate detection across a wide range of attacks.
Code is available at this https://github.com/Ferry-Li/BlackMirror.

