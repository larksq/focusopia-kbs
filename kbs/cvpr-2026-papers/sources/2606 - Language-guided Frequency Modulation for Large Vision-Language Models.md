---
doc_type: source
venue: CVPR 2026
paper_index: 2606
---

# 2606. Language-guided Frequency Modulation for Large Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ouyang_Language-guided_Frequency_Modulation_for_Large_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ouyang_Language-guided_Frequency_Modulation_for_Large_Vision-Language_Models_CVPR_2026_paper.pdf
- Authors: Ouyang, Shuyi, Fang, Gongfan, Ma, Xinyin, Chen, Yen-Wei, Lin, Lanfen, Wang, Xinchao
- Local PDF: not downloaded

## Linked summary

- [[summaries/2606 - Language-guided Frequency Modulation for Large Vision-Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-reasoning|Visual Reasoning]]

## Abstract

Large Vision-Language Models (LVLMs) have demonstrated remarkable capabilities in visual reasoning
across diverse tasks. These tasks place different demands on visual representations: some prioritize
high-level global context, while others emphasize fine-grained local details. However, most existing
methods operate on visual representations primarily in the spatial domain, lacking an explicit
mechanism for distinguishing between high-frequency local details and low-frequency global context.
This limitation hinders fine-grained control of visual representations and complicates their
hierarchical alignment with language. To address this issue, we introduce Language-guided Frequency
Modulation (LFM), a plug-and-play approach that adaptively refines visual signals in the frequency
domain under linguistic guidance. By selectively enhancing critical regions and details, LFM enables
more structured and precise visual processing. Crucially, it adds no extra training parameters,
relying solely on a lightweight learnable projector to refine visual tokens before integration into
the LLM, thereby ensuring minimal computational overhead. Extensive experiments across diverse
vision-language benchmarks highlight LFM's scalability, effectiveness, and broad applicability to
LVLMs.

