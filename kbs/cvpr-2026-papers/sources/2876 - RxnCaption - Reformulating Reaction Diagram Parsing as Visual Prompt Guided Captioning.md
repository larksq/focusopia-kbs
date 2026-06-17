---
doc_type: source
venue: CVPR 2026
paper_index: 2876
---

# 2876. RxnCaption: Reformulating Reaction Diagram Parsing as Visual Prompt Guided Captioning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_RxnCaption_Reformulating_Reaction_Diagram_Parsing_as_Visual_Prompt_Guided_Captioning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_RxnCaption_Reformulating_Reaction_Diagram_Parsing_as_Visual_Prompt_Guided_Captioning_CVPR_2026_paper.pdf
- Authors: Song, Jiahe, Wang, Chuang, Jiang, Bowen, Wang, Yinfan, Zheng, Hao, Wei, Xingjian, Liu, Chengjin, Nie, Rui, Gao, Junyuan, Sun, Jiaxing, Wang, Yubin, Wu, Lijun, Huang, Zhenhua, Wu, Jiang, Yu, Qian, He, Conghui
- Local PDF: not downloaded

## Linked summary

- [[summaries/2876 - RxnCaption - Reformulating Reaction Diagram Parsing as Visual Prompt Guided Captioning]]

## Concepts

- [[concepts/document-understanding|Document Understanding]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Large-scale chemical reaction datasets are crucial for AI research in chemistry. However, existing
chemical reaction data often exist as images within papers, making them not machine-readable and
unusable for training machine learning models. In response to this challenge, we propose the
RxnCaption framework for the task of chemical Reaction Diagram Parsing (RxnDP). Our framework
reformulates the traditional coordinate prediction driven parsing process into an image captioning
problem, which Large Vision Language Models (LVLMs) handle naturally. We introduce a strategy termed
"BBox and Index as Visual Prompt" (BIVP), which uses our state-of-the-art molecular detector,
MolYOLO, to pre-draw molecular bounding boxes and indices directly onto the input image. This turns
the downstream parsing into a natural-language description problem. Extensive experiments show that
the BIVP strategy significantly improves structural extraction quality while simplifying model
design. We further construct the U-RxnDiagram-15k dataset, an order of magnitude larger than prior
real-world literature benchmarks, with a balanced test subset across four layout archetypes.
Experiments demonstrate that RxnCaption-VL achieves state-of-the-art performance on multiple
metrics. We believe our method, dataset, and models will advance structured information extraction
from chemical literature and catalyze broader AI applications in chemistry.

